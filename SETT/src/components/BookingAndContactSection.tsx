import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bus,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  FileCheck2,
  MapPin,
  MessageCircle,
  Minus,
  Plane,
  Plus,
  X,
} from "lucide-react";
import { TRAVEL_BUSINESS, TRAVEL_SERVICES } from "../data/travel";

const BOOKING_SERVICE_ICONS: Record<string, typeof Plane> = {
  "Tiket Pesawat": Plane,
  "Pengurusan Visa": FileCheck2,
  "Sewa Bus Pariwisata": Bus,
  "Paket Tour": Compass,
};

interface BookingAndContactSectionProps {
  preselectedService: string;
  preselectedDetail: string;
}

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

export function BookingAndContactSection({
  preselectedService,
  preselectedDetail,
}: BookingAndContactSectionProps) {
  const [name, setName] = useState("");
  const [selectedService, setSelectedService] = useState(
    preselectedService || TRAVEL_SERVICES[0].title
  );
  const [routeOrDestination, setRouteOrDestination] = useState(preselectedDetail || "");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [passengers, setPassengers] = useState(2);
  const [notes, setNotes] = useState("");

  const [calendarOpen, setCalendarOpen] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const [validationError, setValidationError] = useState<string | null>(null);
  const errorDialogRef = useRef<HTMLDialogElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDetail) {
      setRouteOrDestination(preselectedDetail);
    }
  }, [preselectedDetail]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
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

  const serviceOptions = TRAVEL_SERVICES.map((s) => s.title);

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
      setValidationError("Mohon pilih Tanggal Keberangkatan / Kebutuhan yang diinginkan.");
      return;
    }

    const messageLines = [
      "Halo Star Express Tours & Travel, saya ingin bertanya mengenai layanan perjalanan.",
      "",
      `Nama: ${name.trim()}`,
      `Jenis layanan: ${selectedService}`,
      `Rute / Tujuan / Armada: ${routeOrDestination.trim() || "-"}`,
      `Tanggal perjalanan: ${formatDateID(selectedDate)}`,
      `Jumlah penumpang / peserta: ${passengers} orang`,
      `Catatan tambahan: ${notes.trim() || "-"}`,
      "",
      "Mohon informasi ketersediaan dan estimasi harganya. Terima kasih.",
    ];

    const waUrl = `https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="pemesanan"
      className="bg-[#F4F7FA] py-16 sm:py-20 border-b border-[#DCE5EE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-left">
          <h2 className="text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
            Pemesanan &amp; Lokasi Kantor Manado
          </h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#3E5266]">
            Kirim detail kebutuhan perjalanan langsung ke WhatsApp admin atau kunjungi
            kantor kami di Jalan Martadinata No. 18, Kota Manado.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Dark Navy Contact Card + Map */}
          <div id="kontak" className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="overflow-hidden rounded-2xl bg-[#0F2942] text-white">
              <div className="relative h-28 overflow-hidden bg-[#081726]">
                <img
                  src="/images/tour-bunaken.jpg"
                  alt="Kantor Star Express Tours & Travel Manado"
                  className="h-full w-full object-cover opacity-65"
                  loading="lazy"
                  width={640}
                  height={240}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F2942] via-[#0F2942]/45 to-transparent"
                />
                <h3 className="absolute bottom-3 left-6 text-lg font-bold text-white">
                  Informasi Kantor
                </h3>
              </div>

              <div className="px-6 pb-6 pt-3">
              <dl className="divide-y divide-white/10 text-sm">
                <div className="py-3 flex items-start justify-between gap-4 first:pt-0">
                  <dt className="flex items-center gap-2 text-[#9BB2C9] shrink-0">
                    <Clock className="h-4 w-4 text-[#F5B942]" />
                    <span>Jam Buka</span>
                  </dt>
                  <dd className="text-right">
                    <span className="block font-semibold text-white">
                      Kamis – Selasa
                    </span>
                    <span className="text-xs text-[#CBD8E6]">08.00 – 21.00 WITA</span>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#9BB2C9] shrink-0">
                    <MessageCircle className="h-4 w-4 text-[#F5B942]" />
                    <span>WhatsApp</span>
                  </dt>
                  <dd className="text-right">
                    <a
                      href={`https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#F5B942] hover:underline"
                    >
                      <span>{TRAVEL_BUSINESS.whatsappDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#9BB2C9] shrink-0">
                    <ExternalLink className="h-4 w-4 text-[#F5B942]" />
                    <span>Facebook</span>
                  </dt>
                  <dd className="text-right">
                    <a
                      href={TRAVEL_BUSINESS.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#F5B942] hover:underline"
                    >
                      <span>{TRAVEL_BUSINESS.facebookLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>

                <div className="pt-3">
                  <dt className="flex items-center gap-2 text-[#9BB2C9]">
                    <MapPin className="h-4 w-4 text-[#F5B942]" />
                    <span>Alamat</span>
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#CBD8E6]">
                    {TRAVEL_BUSINESS.address}
                  </dd>
                </div>
              </dl>
              </div>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#DCE5EE] bg-white">
              <iframe
                title="Peta Lokasi Star Express Tours & Travel Manado"
                src={TRAVEL_BUSINESS.googleMapsEmbedUrl}
                className="min-h-[220px] w-full flex-1 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between gap-3 border-t border-[#DCE5EE] px-4 py-2.5 text-xs">
                <span className="text-[#4D6277]">Dendengan Luar, Paal Dua, Manado</span>
                <a
                  href={TRAVEL_BUSINESS.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1E6FB8] hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Booking Card */}
          <div className="lg:col-span-7 flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#DCE5EE] bg-white p-6 sm:p-8 shadow-xs">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Segmented Service Pills */}
                <div>
                  <span className="block text-xs font-semibold text-[#0F2942]">
                    Pilih Layanan yang Dibutuhkan
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {serviceOptions.map((option) => {
                      const active = selectedService === option;
                      const Icon = BOOKING_SERVICE_ICONS[option] ?? Plane;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedService(option)}
                          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? "border-[#0F2942] bg-[#0F2942] text-white"
                              : "border-[#DCE5EE] bg-[#F4F7FA] text-[#3E5266] hover:border-[#1E6FB8] hover:text-[#0F2942]"
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? "text-[#F5B942]" : "text-[#1E6FB8]"
                            }`}
                          />
                          <span className="truncate">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="travel-name"
                      className="block text-xs font-semibold text-[#0F2942]"
                    >
                      Nama Lengkap <span className="text-[#E59500]">*</span>
                    </label>
                    <input
                      id="travel-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Hendra Tumewu"
                      className="mt-1.5 w-full rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-3.5 py-2.5 text-sm text-[#0F2942] placeholder-[#94A3B8] transition-colors focus:border-[#1E6FB8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="travel-route"
                      className="block text-xs font-semibold text-[#0F2942]"
                    >
                      Rute / Negara Tujuan / Paket
                    </label>
                    <input
                      id="travel-route"
                      type="text"
                      value={routeOrDestination}
                      onChange={(e) => setRouteOrDestination(e.target.value)}
                      placeholder="Contoh: Manado–Jakarta / Visa Jepang"
                      className="mt-1.5 w-full rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-3.5 py-2.5 text-sm text-[#0F2942] placeholder-[#94A3B8] transition-colors focus:border-[#1E6FB8] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Custom Calendar Date Picker */}
                  <div ref={calendarRef} className="relative">
                    <span className="block text-xs font-semibold text-[#0F2942]">
                      Tanggal Perjalanan <span className="text-[#E59500]">*</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalendarOpen((o) => !o)}
                      className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-3.5 py-2.5 text-left text-sm text-[#0F2942] transition-colors hover:border-[#1E6FB8] focus:border-[#1E6FB8] focus:bg-white focus:outline-none cursor-pointer"
                      aria-expanded={calendarOpen}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#1E6FB8]" />
                        <span className={selectedDate ? "text-[#0F2942]" : "text-[#94A3B8]"}>
                          {selectedDate ? formatDateID(selectedDate) : "Pilih tanggal"}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#6B7E91] transition-transform ${
                          calendarOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {calendarOpen && (
                      <div className="absolute left-0 top-full z-50 mt-2 w-full max-w-[330px] rounded-xl border border-[#DCE5EE] bg-white p-4 shadow-xl">
                        <div className="flex items-center justify-between pb-3">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            aria-label="Bulan sebelumnya"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5EE] text-[#0F2942] hover:bg-[#EFF5FB] cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <span className="text-sm font-bold text-[#0F2942]">
                            {MONTHS_ID[viewMonth]} {viewYear}
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            aria-label="Bulan berikutnya"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5EE] text-[#0F2942] hover:bg-[#EFF5FB] cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#6B7E91]">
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
                                    ? "cursor-not-allowed text-[#CBD5E1]"
                                    : isSelected
                                    ? "bg-[#0F2942] font-bold text-white cursor-pointer"
                                    : isToday
                                    ? "border border-[#1E6FB8] font-semibold text-[#1E6FB8] hover:bg-[#EFF5FB] cursor-pointer"
                                    : "text-[#0F2942] hover:bg-[#EFF5FB] cursor-pointer"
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

                  {/* Custom Passenger Stepper */}
                  <div>
                    <span className="block text-xs font-semibold text-[#0F2942]">
                      Jumlah Penumpang / Peserta
                    </span>
                    <div className="mt-1.5 flex items-center justify-between rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                        aria-label="Kurangi jumlah"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5EE] bg-white text-[#0F2942] hover:bg-[#EFF5FB] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-sm font-bold text-[#0F2942]">
                        {passengers} orang
                      </span>
                      <button
                        type="button"
                        onClick={() => setPassengers((p) => p + 1)}
                        aria-label="Tambah jumlah"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5EE] bg-white text-[#0F2942] hover:bg-[#EFF5FB] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="travel-notes"
                    className="block text-xs font-semibold text-[#0F2942]"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="travel-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Perlu info bagasi tambahan atau durasi sewa bus 2 hari"
                    className="mt-1.5 w-full rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-3.5 py-2.5 text-sm text-[#0F2942] placeholder-[#94A3B8] transition-colors focus:border-[#1E6FB8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E59500] px-6 py-3.5 text-sm font-bold text-[#0F2942] transition-colors hover:bg-[#f2a81d] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim Pertanyaan via WhatsApp ({TRAVEL_BUSINESS.whatsappDisplay})</span>
                  </button>
                  <p className="mt-2.5 text-xs text-[#6B7E91]">
                    Admin akan membalas dengan informasi ketersediaan jadwal dan estimasi harga.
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
        className="m-auto w-[90vw] max-w-md rounded-xl border border-[#DCE5EE] border-l-4 border-l-[#E59500] bg-white p-0 text-[#0F2942] shadow-2xl backdrop:bg-[#0F2942]/60"
        aria-labelledby="sett-validation-title"
      >
        {validationError && (
          <div className="p-5 sm:p-6 text-left">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#E59500]" />
                <h3 id="sett-validation-title" className="text-base font-bold text-[#0F2942]">
                  Lengkapi Data Perjalanan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setValidationError(null)}
                aria-label="Tutup peringatan"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7E91] hover:bg-[#F4F7FA] hover:text-[#0F2942] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#3E5266]">
              {validationError}
            </p>
            <div className="mt-5 flex justify-start">
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="rounded-lg bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193d60] cursor-pointer"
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
