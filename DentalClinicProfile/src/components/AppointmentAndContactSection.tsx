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
  ShieldAlert,
  X,
} from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";
import { DENTAL_SERVICES } from "../data/services";
import { DOCTORS } from "../data/doctors";

interface AppointmentAndContactSectionProps {
  preselectedService: string;
  serviceTick: number;
  preselectedDoctor: string;
  doctorTick: number;
}

const TIME_SLOTS = [
  "Pagi (09.00–12.00)",
  "Siang (12.00–15.00)",
  "Sore (15.00–18.00)",
  "Malam (18.00–21.00)",
];
const FLEXIBLE_TIME = "Fleksibel (Sesuaikan Jadwal Klinik)";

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

export function AppointmentAndContactSection({
  preselectedService,
  serviceTick,
  preselectedDoctor,
  doctorTick,
}: AppointmentAndContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(
    preselectedService || DENTAL_SERVICES[0].title
  );
  const [selectedDoctor, setSelectedDoctor] = useState(
    preselectedDoctor || DOCTORS[0].name
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");

  const [serviceOpen, setServiceOpen] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const [validationError, setValidationError] = useState<string | null>(null);
  const errorDialogRef = useRef<HTMLDialogElement>(null);

  const [serviceHighlighted, setServiceHighlighted] = useState(false);
  const [doctorHighlighted, setDoctorHighlighted] = useState(false);

  const serviceRef = useRef<HTMLDivElement>(null);
  const doctorRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (serviceTick > 0 && preselectedService) {
      setSelectedService(preselectedService);
      setNotes((prev) =>
        !prev.trim() || prev.startsWith("Ingin menjadwalkan layanan ")
          ? `Ingin menjadwalkan layanan ${preselectedService}.`
          : prev
      );
      setServiceHighlighted(true);
      const timer = window.setTimeout(() => setServiceHighlighted(false), 1800);
      return () => window.clearTimeout(timer);
    }
  }, [preselectedService, serviceTick]);

  useEffect(() => {
    if (doctorTick > 0 && preselectedDoctor) {
      setSelectedDoctor(preselectedDoctor);
      setDoctorHighlighted(true);
      const timer = window.setTimeout(() => setDoctorHighlighted(false), 1800);
      return () => window.clearTimeout(timer);
    }
  }, [preselectedDoctor, doctorTick]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (serviceRef.current && !serviceRef.current.contains(target)) {
        setServiceOpen(false);
      }
      if (doctorRef.current && !doctorRef.current.contains(target)) {
        setDoctorOpen(false);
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
    ...DENTAL_SERVICES.map((s) => s.title),
    "Lainnya / Belum Yakin (Konsultasi Awal)",
  ];

  const doctorOptions = [
    ...DOCTORS.map((d) => d.name),
    "Dokter yang Tersedia Sesuai Jadwal",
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
      setValidationError("Mohon isi Nama Lengkap Anda terlebih dahulu.");
      return;
    }

    if (!phone.trim() || phone.replace(/\D/g, "").length < 9) {
      setValidationError(
        "Mohon isi Nomor WhatsApp yang aktif (minimal 9 digit) agar admin dapat menghubungi Anda."
      );
      return;
    }

    if (!selectedDate) {
      setValidationError("Mohon pilih Tanggal Kunjungan yang diinginkan.");
      return;
    }

    const messageLines = [
      "Halo New Life Dental Clinic, saya ingin melakukan reservasi konsultasi.",
      "",
      `Nama: ${name.trim()}`,
      `Nomor WhatsApp: ${phone.trim()}`,
      `Layanan yang ingin dikonsultasikan: ${selectedService}`,
      `Dokter pilihan: ${selectedDoctor}`,
      `Tanggal yang diinginkan: ${formatDateID(selectedDate)}`,
      `Waktu yang diinginkan: ${selectedTime}`,
      `Catatan: ${notes.trim() ? notes.trim() : "-"}`,
      "",
      "Mohon informasi ketersediaan jadwal. Terima kasih.",
    ];

    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reservasi"
      className="bg-white py-16 sm:py-20 border-b border-[#E6E0D4]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Kontak & Peta Lokasi */}
          <div id="kontak" className="lg:col-span-6 space-y-8">
            <div className="text-left">
              <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
                Kontak &amp; Lokasi Klinik
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4F4D47]">
                Hubungi admin untuk konfirmasi jadwal dokter atau kunjungi langsung klinik
                kami di Surakarta.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F5] p-3.5 text-left">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9A7222]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Jam Praktik</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#121417]">
                    09.00 – 21.00 WIB
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5E5B54]">
                    Setiap hari atau perjanjian
                  </p>
                </div>

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[#E6E0D4] bg-[#FAF8F5] p-3.5 text-left transition-colors hover:border-[#B5892E]/70"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#9A7222]">
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Admin</span>
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-70 group-hover:opacity-100" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#121417] group-hover:text-[#9A7222]">
                    {CLINIC_INFO.whatsappDisplay}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5E5B54]">
                    Respon cepat konfirmasi jadwal
                  </p>
                </a>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="group rounded-xl border border-[#E6E0D4] bg-[#FAF8F5] p-3.5 text-left transition-colors hover:border-[#B5892E]/70"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9A7222]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Resmi</span>
                  </div>
                  <p className="mt-1.5 truncate text-xs sm:text-sm font-bold text-[#121417] group-hover:text-[#9A7222]">
                    {CLINIC_INFO.email}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5E5B54]">
                    Pertanyaan &amp; korespondensi
                  </p>
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[#E6E0D4] bg-[#FAF8F5] p-3.5 text-left transition-colors hover:border-[#B5892E]/70"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#9A7222]">
                    <span className="inline-flex items-center gap-2">
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Instagram</span>
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-70 group-hover:opacity-100" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 truncate text-xs sm:text-sm font-bold text-[#121417] group-hover:text-[#9A7222]">
                    {CLINIC_INFO.instagramHandle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5E5B54]">
                    Edukasi &amp; dokumentasi kasus
                  </p>
                </a>
              </div>

              <div className="mt-3 rounded-xl border border-[#E6E0D4] bg-[#FAF8F5] p-3.5 text-left">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9A7222]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Alamat Klinik</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4F4D47]">
                  {CLINIC_INFO.address}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E6E0D4] bg-white">
              <iframe
                title="Peta Lokasi New Life Dental Clinic Surakarta"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between gap-3 border-t border-[#E6E0D4] bg-[#FAF8F5] px-4 py-2.5 text-xs">
                <span className="text-[#5E5B54]">Kratonan, Serengan, Surakarta</span>
                <a
                  href={CLINIC_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#9A7222] hover:text-[#121417] hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Reservasi Form */}
          <div id="reservasi-form" className="lg:col-span-6 scroll-mt-24">
            <div className="rounded-xl border border-[#E6E0D4] border-t-4 border-t-[#B5892E] bg-[#FAF8F5] p-6 shadow-sm sm:p-8">
              <div className="text-left">
                <h2 className="text-2xl font-bold tracking-tight text-[#121417]">
                  Reservasi Konsultasi
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4F4D47]">
                  Isi data singkat di bawah untuk mengirim permintaan jadwal langsung ke
                  WhatsApp admin klinik.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#4F4D47]">
                  <span className="rounded-full border border-[#E6E0D4] bg-white px-2.5 py-1 text-[#121417]">
                    1. Isi Data
                  </span>
                  <span aria-hidden="true" className="text-[#9A7222]">→</span>
                  <span className="rounded-full border border-[#E6E0D4] bg-white px-2.5 py-1 text-[#121417]">
                    2. Kirim ke WhatsApp
                  </span>
                  <span aria-hidden="true" className="text-[#9A7222]">→</span>
                  <span className="rounded-full border border-[#E6E0D4] bg-white px-2.5 py-1 text-[#121417]">
                    3. Admin Konfirmasi
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold text-[#121417]"
                    >
                      Nama Lengkap <span className="text-[#B5892E]">*</span>
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="mt-1.5 w-full rounded-lg border border-[#E6E0D4] bg-white px-3.5 py-2.5 text-sm text-[#121417] placeholder-[#9B9589] transition-colors focus:border-[#B5892E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-semibold text-[#121417]"
                    >
                      Nomor WhatsApp <span className="text-[#B5892E]">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="mt-1.5 w-full rounded-lg border border-[#E6E0D4] bg-white px-3.5 py-2.5 text-sm text-[#121417] placeholder-[#9B9589] transition-colors focus:border-[#B5892E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div ref={serviceRef} className="relative">
                    <span className="block text-xs font-semibold text-[#121417]">
                      Layanan Konsultasi
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setServiceOpen((o) => !o);
                        setDoctorOpen(false);
                        setCalendarOpen(false);
                      }}
                      className={`mt-1.5 flex w-full items-center justify-between rounded-lg border bg-white px-3.5 py-2.5 text-left text-sm text-[#121417] transition-all hover:border-[#B5892E] focus:border-[#B5892E] focus:outline-none cursor-pointer ${
                        serviceHighlighted
                          ? "border-[#B5892E] ring-2 ring-[#B5892E]/40"
                          : "border-[#E6E0D4]"
                      }`}
                      aria-expanded={serviceOpen}
                    >
                      <span className="truncate">{selectedService}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5E5B54] transition-transform ${
                          serviceOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {serviceOpen && (
                      <ul
                        role="listbox"
                        className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-60 overflow-y-auto rounded-lg border border-[#E6E0D4] bg-white p-1.5 shadow-lg"
                      >
                        {serviceOptions.map((option) => (
                          <li key={option}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedService(option);
                                setServiceOpen(false);
                              }}
                              className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                selectedService === option
                                  ? "bg-[#F7F1E3] font-semibold text-[#9A7222]"
                                  : "text-[#121417] hover:bg-[#FAF8F5]"
                              }`}
                            >
                              {option}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div ref={doctorRef} className="relative">
                    <span className="block text-xs font-semibold text-[#121417]">
                      Dokter Pilihan
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDoctorOpen((o) => !o);
                        setServiceOpen(false);
                        setCalendarOpen(false);
                      }}
                      className={`mt-1.5 flex w-full items-center justify-between rounded-lg border bg-white px-3.5 py-2.5 text-left text-sm text-[#121417] transition-all hover:border-[#B5892E] focus:border-[#B5892E] focus:outline-none cursor-pointer ${
                        doctorHighlighted
                          ? "border-[#B5892E] ring-2 ring-[#B5892E]/40"
                          : "border-[#E6E0D4]"
                      }`}
                      aria-expanded={doctorOpen}
                    >
                      <span className="truncate">{selectedDoctor}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5E5B54] transition-transform ${
                          doctorOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {doctorOpen && (
                      <ul
                        role="listbox"
                        className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-60 overflow-y-auto rounded-lg border border-[#E6E0D4] bg-white p-1.5 shadow-lg"
                      >
                        {doctorOptions.map((option) => (
                          <li key={option}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDoctor(option);
                                setDoctorOpen(false);
                              }}
                              className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                selectedDoctor === option
                                  ? "bg-[#F7F1E3] font-semibold text-[#9A7222]"
                                  : "text-[#121417] hover:bg-[#FAF8F5]"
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

                <div ref={calendarRef} className="relative">
                  <span className="block text-xs font-semibold text-[#121417]">
                    Tanggal Kunjungan <span className="text-[#B5892E]">*</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCalendarOpen((o) => !o);
                      setServiceOpen(false);
                      setDoctorOpen(false);
                    }}
                    className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#E6E0D4] bg-white px-3.5 py-2.5 text-left text-sm text-[#121417] transition-colors hover:border-[#B5892E] focus:border-[#B5892E] focus:outline-none cursor-pointer"
                    aria-expanded={calendarOpen}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#9A7222]" />
                      <span className={selectedDate ? "text-[#121417]" : "text-[#9B9589]"}>
                        {selectedDate ? formatDateID(selectedDate) : "Pilih tanggal kunjungan"}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#5E5B54] transition-transform ${
                        calendarOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {calendarOpen && (
                    <div className="absolute left-0 top-full z-50 mt-2 w-full max-w-[330px] rounded-xl border border-[#E6E0D4] bg-white p-4 shadow-xl">
                      <div className="flex items-center justify-between pb-3">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          aria-label="Bulan sebelumnya"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D4] text-[#121417] hover:bg-[#F7F1E3] cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-bold text-[#121417]">
                          {MONTHS_ID[viewMonth]} {viewYear}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          aria-label="Bulan berikutnya"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D4] text-[#121417] hover:bg-[#F7F1E3] cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#5E5B54]">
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
                                  ? "bg-[#121417] font-bold text-[#D4AF5A] cursor-pointer"
                                  : isToday
                                  ? "border border-[#B5892E] font-semibold text-[#9A7222] hover:bg-[#F7F1E3] cursor-pointer"
                                  : "text-[#121417] hover:bg-[#F7F1E3] cursor-pointer"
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
                  <span className="block text-xs font-semibold text-[#121417]">
                    Waktu yang Diinginkan
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? "border-[#121417] bg-[#121417] text-[#D4AF5A]"
                              : "border-[#E6E0D4] bg-white text-[#4F4D47] hover:border-[#B5892E]/60"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setSelectedTime(FLEXIBLE_TIME)}
                      className={`col-span-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        selectedTime === FLEXIBLE_TIME
                          ? "border-[#121417] bg-[#121417] text-[#D4AF5A]"
                          : "border-[#E6E0D4] bg-white text-[#4F4D47] hover:border-[#B5892E]/60"
                      }`}
                    >
                      {FLEXIBLE_TIME}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-notes"
                    className="block text-xs font-semibold text-[#121417]"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Jadwal sore atau kunjungan keluarga"
                    className="mt-1.5 w-full rounded-lg border border-[#E6E0D4] bg-white px-3.5 py-2.5 text-sm text-[#121417] placeholder-[#9B9589] transition-colors focus:border-[#B5892E] focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#121417] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#252930] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF5A]" />
                    <span>Kirim Permintaan Reservasi via WhatsApp</span>
                  </button>
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#5E5B54]">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7222]" />
                    <span>
                      Website bersifat informatif dan tidak menggantikan konsultasi
                      dokter gigi. Jadwal dikonfirmasi oleh admin melalui WhatsApp.
                    </span>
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
        className="m-auto w-[90vw] max-w-md rounded-xl border border-[#E6E0D4] border-l-4 border-l-[#B5892E] bg-white p-0 text-[#121417] shadow-2xl backdrop:bg-[#121417]/60"
        aria-labelledby="validation-title"
      >
        {validationError && (
          <div className="p-5 sm:p-6 text-left">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#B5892E]" />
                <h3 id="validation-title" className="text-base font-bold text-[#121417]">
                  Lengkapi Data Reservasi
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setValidationError(null)}
                aria-label="Tutup peringatan"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5E5B54] hover:bg-[#F7F1E3] hover:text-[#121417] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4F4D47]">
              {validationError}
            </p>
            <div className="mt-5 flex justify-start">
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="rounded-lg bg-[#121417] px-4 py-2 text-xs font-semibold text-white hover:bg-[#252930] cursor-pointer"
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
