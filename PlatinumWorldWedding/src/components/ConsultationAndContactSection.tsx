import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import { BUSINESS_INFO } from "../data/business";
import { WEDDING_SERVICES } from "../data/services";

interface ConsultationAndContactSectionProps {
  preselectedService: string;
  preselectedPackage: string;
}

const EVENT_TYPES = [
  "Pernikahan (Akad & Resepsi)",
  "Lamaran / Engagement",
  "Intimate Wedding",
  "Ulang Tahun / Acara Keluarga",
  "Acara Khusus Lainnya",
];

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const DAYS_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function formatDateID(date: Date): string {
  return `${date.getDate()} ${MONTHS_ID[date.getMonth()]} ${date.getFullYear()}`;
}

export function ConsultationAndContactSection({
  preselectedService,
  preselectedPackage,
}: ConsultationAndContactSectionProps) {
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [eventLocation, setEventLocation] = useState("");
  const [neededService, setNeededService] = useState(
    preselectedService || WEDDING_SERVICES[0].title
  );
  const [themeConcept, setThemeConcept] = useState("");
  const [guestEstimate, setGuestEstimate] = useState("");
  const [budgetEstimate, setBudgetEstimate] = useState("");
  const [notes, setNotes] = useState("");

  const [eventOpen, setEventOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const [validationError, setValidationError] = useState<string | null>(null);
  const errorDialogRef = useRef<HTMLDialogElement>(null);

  const eventRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedService) {
      setNeededService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedPackage) {
      setThemeConcept(`Tertarik paket: ${preselectedPackage}`);
    }
  }, [preselectedPackage]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (eventRef.current && !eventRef.current.contains(target)) {
        setEventOpen(false);
      }
      if (serviceRef.current && !serviceRef.current.contains(target)) {
        setServiceOpen(false);
      }
      if (calendarRef.current && !calendarRef.current.contains(target)) {
        setCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const dialog = errorDialogRef.current;
    if (!dialog) return;
    if (validationError) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [validationError]);

  const serviceOptions = [
    ...WEDDING_SERVICES.map((s) => s.title),
    "Paket Lengkap (WO + Dekorasi + MUA + Hantaran)",
  ];

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setValidationError("Mohon isi Nama Anda terlebih dahulu.");
      return;
    }

    if (!selectedDate) {
      setValidationError("Mohon pilih perkiraan Tanggal Acara Anda.");
      return;
    }

    const messageLines = [
      "Halo Platinum World Wedding, saya tertarik untuk menggunakan layanan Anda.",
      `Nama: ${name.trim()}`,
      `Jenis acara: ${eventType}`,
      `Tanggal acara: ${formatDateID(selectedDate)}`,
      `Lokasi acara: ${eventLocation.trim() || "Pekanbaru (akan didiskusikan)"}`,
      `Layanan yang dibutuhkan: ${neededService}`,
      `Konsep atau tema acara: ${themeConcept.trim() || "-"}`,
      `Estimasi jumlah tamu: ${guestEstimate.trim() || "-"}`,
      `Estimasi anggaran: ${budgetEstimate.trim() || "-"}`,
      `Catatan tambahan: ${notes.trim() || "-"}`,
      "Saya ingin berkonsultasi mengenai paket dan layanan yang tersedia. Terima kasih.",
    ];

    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="konsultasi"
      className="bg-[#F8F5EF] py-16 sm:py-20 text-[#080808] border-t border-[#E2DACB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Studio Contact & Map */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl">
                Kontak &amp; Lokasi Studio
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#47433D]">
                Konsultasikan konsep acara, ketersediaan tanggal, dan penawaran paket
                langsung bersama tim {BUSINESS_INFO.name} ({BUSINESS_INFO.contactPerson}).
              </p>

              <dl className="mt-6 divide-y divide-[#E2DACB] border-y border-[#E2DACB] text-sm">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 font-semibold text-[#080808] shrink-0">
                    <MessageCircle className="h-4 w-4 text-[#9C7A1F]" />
                    <span>WhatsApp ({BUSINESS_INFO.contactPerson})</span>
                  </dt>
                  <dd className="text-right">
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#9C7A1F] hover:text-[#080808] hover:underline"
                    >
                      <span>{BUSINESS_INFO.whatsappDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 font-semibold text-[#080808] shrink-0">
                    <Mail className="h-4 w-4 text-[#9C7A1F]" />
                    <span>Email</span>
                  </dt>
                  <dd className="text-right min-w-0">
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="block truncate text-[#47433D] hover:text-[#9C7A1F] hover:underline"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </dd>
                </div>

                <div className="py-3.5 flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 font-semibold text-[#080808] shrink-0">
                    <Clock className="h-4 w-4 text-[#9C7A1F]" />
                    <span>Jadwal Studio</span>
                  </dt>
                  <dd className="text-right text-xs leading-relaxed text-[#47433D]">
                    {BUSINESS_INFO.hoursNote}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="flex items-center gap-2 font-semibold text-[#080808]">
                    <Instagram className="h-4 w-4 text-[#9C7A1F]" />
                    <span>Instagram Resmi</span>
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {Object.values(BUSINESS_INFO.instagrams).map((ig) => (
                      <a
                        key={ig.handle}
                        href={ig.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[#DCD4C6] bg-white px-2.5 py-1 text-xs font-medium text-[#080808] hover:border-[#D4AF37]"
                      >
                        <span>{ig.handle}</span>
                        <ExternalLink className="h-3 w-3 text-[#7A7469]" />
                      </a>
                    ))}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="flex items-center gap-2 font-semibold text-[#080808]">
                    <MapPin className="h-4 w-4 text-[#9C7A1F]" />
                    <span>Alamat Studio</span>
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-[#47433D]">
                    {BUSINESS_INFO.address}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCD4C6] bg-white">
              <iframe
                title="Peta Studio Platinum World Wedding Pekanbaru"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="h-60 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between gap-3 border-t border-[#E2DACB] px-4 py-2.5 text-xs">
                <span className="text-[#5E5B54]">Kota Pekanbaru, Riau 28112</span>
                <a
                  href={BUSINESS_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#9C7A1F] hover:text-[#080808] hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: WhatsApp Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCD4C6] bg-white p-6 sm:p-8">
              <div className="text-left">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
                  Formulir Konsultasi Acara
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#47433D]">
                  Lengkapi detail rencana acara Anda untuk menyusun pesan konsultasi
                  otomatis ke WhatsApp {BUSINESS_INFO.contactPerson}.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold text-[#080808]"
                    >
                      Nama Lengkap <span className="text-[#9C7A1F]">*</span>
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Rina &amp; Dimas"
                      className="mt-1.5 w-full rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#080808] placeholder-[#9B9589] transition-colors focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Custom Dropdown: Jenis Acara */}
                  <div ref={eventRef} className="relative">
                    <span className="block text-xs font-semibold text-[#080808]">
                      Jenis Acara
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEventOpen((o) => !o);
                        setServiceOpen(false);
                        setCalendarOpen(false);
                      }}
                      className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-left text-sm text-[#080808] transition-colors hover:border-[#D4AF37] focus:border-[#D4AF37] focus:bg-white focus:outline-none cursor-pointer"
                      aria-expanded={eventOpen}
                    >
                      <span className="truncate">{eventType}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#7A7469] transition-transform ${
                          eventOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {eventOpen && (
                      <ul
                        role="listbox"
                        className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-60 overflow-y-auto rounded-lg border border-[#DCD4C6] bg-white p-1.5 shadow-lg"
                      >
                        {EVENT_TYPES.map((option) => (
                          <li key={option}>
                            <button
                              type="button"
                              onClick={() => {
                                setEventType(option);
                                setEventOpen(false);
                              }}
                              className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                eventType === option
                                  ? "bg-[#F8F5EF] font-semibold text-[#9C7A1F]"
                                  : "text-[#080808] hover:bg-[#FAF8F5]"
                              }`}
                            >
                              {option}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Custom Calendar Date Picker */}
                  <div ref={calendarRef} className="relative">
                    <span className="block text-xs font-semibold text-[#080808]">
                      Tanggal Acara <span className="text-[#9C7A1F]">*</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCalendarOpen((o) => !o);
                        setEventOpen(false);
                        setServiceOpen(false);
                      }}
                      className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-left text-sm text-[#080808] transition-colors hover:border-[#D4AF37] focus:border-[#D4AF37] focus:bg-white focus:outline-none cursor-pointer"
                      aria-expanded={calendarOpen}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#9C7A1F]" />
                        <span className={selectedDate ? "text-[#080808]" : "text-[#9B9589]"}>
                          {selectedDate ? formatDateID(selectedDate) : "Pilih tanggal acara"}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#7A7469] transition-transform ${
                          calendarOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {calendarOpen && (
                      <div className="absolute left-0 top-full z-50 mt-2 w-full max-w-[330px] rounded-xl border border-[#DCD4C6] bg-white p-4 shadow-xl">
                        <div className="flex items-center justify-between pb-3">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            aria-label="Bulan sebelumnya"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCD4C6] text-[#080808] hover:bg-[#F8F5EF] cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <span className="text-sm font-bold text-[#080808]">
                            {MONTHS_ID[viewMonth]} {viewYear}
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            aria-label="Bulan berikutnya"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCD4C6] text-[#080808] hover:bg-[#F8F5EF] cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#7A7469]">
                          {DAYS_ID.map((d) => (
                            <div key={d} className="py-1">
                              {d}
                            </div>
                          ))}
                        </div>

                        <div className="mt-1 grid grid-cols-7 gap-1 text-center text-sm">
                          {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                            <div key={`empty-${idx}`} />
                          ))}

                          {Array.from({ length: daysInMonth }).map((_, idx) => {
                            const dayNumber = idx + 1;
                            const cellDate = new Date(viewYear, viewMonth, dayNumber);
                            cellDate.setHours(0, 0, 0, 0);
                            const isPast = cellDate < today;
                            const isSelected =
                              selectedDate &&
                              selectedDate.getDate() === dayNumber &&
                              selectedDate.getMonth() === viewMonth &&
                              selectedDate.getFullYear() === viewYear;
                            const isToday = cellDate.getTime() === today.getTime();

                            return (
                              <button
                                key={dayNumber}
                                type="button"
                                disabled={isPast}
                                onClick={() => {
                                  setSelectedDate(cellDate);
                                  setCalendarOpen(false);
                                }}
                                className={`flex h-9 w-full items-center justify-center rounded-lg text-sm transition-colors ${
                                  isPast
                                    ? "cursor-not-allowed text-[#C9C3B7]"
                                    : isSelected
                                    ? "bg-[#080808] font-bold text-[#D4AF37] cursor-pointer"
                                    : isToday
                                    ? "border border-[#D4AF37] font-semibold text-[#9C7A1F] hover:bg-[#F8F5EF] cursor-pointer"
                                    : "text-[#080808] hover:bg-[#F8F5EF] cursor-pointer"
                                }`}
                              >
                                {dayNumber}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="event-location"
                      className="block text-xs font-semibold text-[#080808]"
                    >
                      Lokasi Acara
                    </label>
                    <input
                      id="event-location"
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Contoh: Hotel / Gedung / Rumah di Pekanbaru"
                      className="mt-1.5 w-full rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#080808] placeholder-[#9B9589] transition-colors focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Custom Dropdown: Layanan yang Dibutuhkan */}
                  <div ref={serviceRef} className="relative">
                    <span className="block text-xs font-semibold text-[#080808]">
                      Layanan yang Dibutuhkan
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setServiceOpen((o) => !o);
                        setEventOpen(false);
                        setCalendarOpen(false);
                      }}
                      className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-left text-sm text-[#080808] transition-colors hover:border-[#D4AF37] focus:border-[#D4AF37] focus:bg-white focus:outline-none cursor-pointer"
                      aria-expanded={serviceOpen}
                    >
                      <span className="truncate">{neededService}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#7A7469] transition-transform ${
                          serviceOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {serviceOpen && (
                      <ul
                        role="listbox"
                        className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-60 overflow-y-auto rounded-lg border border-[#DCD4C6] bg-white p-1.5 shadow-lg"
                      >
                        {serviceOptions.map((option) => (
                          <li key={option}>
                            <button
                              type="button"
                              onClick={() => {
                                setNeededService(option);
                                setServiceOpen(false);
                              }}
                              className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                neededService === option
                                  ? "bg-[#F8F5EF] font-semibold text-[#9C7A1F]"
                                  : "text-[#080808] hover:bg-[#FAF8F5]"
                              }`}
                            >
                              {option}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="theme-concept"
                      className="block text-xs font-semibold text-[#080808]"
                    >
                      Konsep atau Tema Acara
                    </label>
                    <input
                      id="theme-concept"
                      type="text"
                      value={themeConcept}
                      onChange={(e) => setThemeConcept(e.target.value)}
                      placeholder="Contoh: Black &amp; Gold / Ivory Classic / Adat"
                      className="mt-1.5 w-full rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#080808] placeholder-[#9B9589] transition-colors focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-estimate"
                      className="block text-xs font-semibold text-[#080808]"
                    >
                      Estimasi Jumlah Tamu
                    </label>
                    <input
                      id="guest-estimate"
                      type="text"
                      value={guestEstimate}
                      onChange={(e) => setGuestEstimate(e.target.value)}
                      placeholder="Contoh: 300 pax / 500 pax"
                      className="mt-1.5 w-full rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#080808] placeholder-[#9B9589] transition-colors focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budget-estimate"
                      className="block text-xs font-semibold text-[#080808]"
                    >
                      Estimasi Anggaran (Opsional)
                    </label>
                    <input
                      id="budget-estimate"
                      type="text"
                      value={budgetEstimate}
                      onChange={(e) => setBudgetEstimate(e.target.value)}
                      placeholder="Contoh: Menyesuaikan paket"
                      className="mt-1.5 w-full rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#080808] placeholder-[#9B9589] transition-colors focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-xs font-semibold text-[#080808]"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="client-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Sekalian tanya jadwal MUA & hantaran"
                    className="mt-1.5 w-full rounded-lg border border-[#DCD4C6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#080808] placeholder-[#9B9589] transition-colors focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#080808] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#242424] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                    <span>Kirim Konsultasi via WhatsApp</span>
                  </button>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#7A7469]">
                    Detail layanan, harga, dan ketersediaan tanggal akan dikonfirmasi
                    langsung oleh admin Platinum World Wedding via WhatsApp.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Left-aligned Validation Dialog */}
      <dialog
        ref={errorDialogRef}
        onCancel={() => setValidationError(null)}
        onClick={(e) => {
          if (e.target === errorDialogRef.current) {
            setValidationError(null);
          }
        }}
        className="m-auto w-[90vw] max-w-md rounded-xl border border-[#DCD4C6] border-l-4 border-l-[#D4AF37] bg-white p-0 text-[#080808] shadow-2xl backdrop:bg-black/70"
        aria-labelledby="pww-validation-title"
      >
        {validationError && (
          <div className="p-5 sm:p-6 text-left">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#9C7A1F]" />
                <h3
                  id="pww-validation-title"
                  className="font-display text-lg font-bold text-[#080808]"
                >
                  Lengkapi Data Konsultasi
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setValidationError(null)}
                aria-label="Tutup peringatan"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#7A7469] hover:bg-[#F8F5EF] hover:text-[#080808] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#47433D]">
              {validationError}
            </p>
            <div className="mt-5 flex justify-start">
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="rounded-lg bg-[#080808] px-4 py-2 text-xs font-semibold text-white hover:bg-[#242424] cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
