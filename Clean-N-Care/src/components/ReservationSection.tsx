import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Check,
  Star,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import {
  CARE_PACKAGES,
  VEHICLE_TYPES,
  getPackagePrice,
  type VehicleTypeId,
} from '../data/packages';
import { TESTIMONIALS } from '../data/testimonials';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/business';

interface ReservationSectionProps {
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  selectedPackageId: string;
  onChangePackageId: (id: string) => void;
  selectedVehicleId: VehicleTypeId;
  onChangeVehicleId: (id: VehicleTypeId) => void;
}

const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const DAY_NAMES_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const TIME_SLOTS = [
  '08.30',
  '09.30',
  '10.30',
  '13.00',
  '14.30',
  '16.00',
];

function toDateString(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getTodayString(): string {
  const now = new Date();
  return toDateString(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatDateId(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d} ${MONTH_NAMES_ID[m - 1]} ${y}`;
}

type DropdownKind = 'service' | 'package' | 'calendar' | null;

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  selectedServiceId,
  onChangeServiceId,
  selectedPackageId,
  onChangePackageId,
  selectedVehicleId,
  onChangeVehicleId,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [reservationDate, setReservationDate] = useState('');
  const [reservationTime, setReservationTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [customAlert, setCustomAlert] = useState<{
    title: string;
    message: string;
    target: 'name' | 'phone' | 'date' | 'time';
  } | null>(null);
  const [requestSent, setRequestSent] = useState(false);

  const [testiIdx, setTestiIdx] = useState(0);
  const [testiPaused, setTestiPaused] = useState(false);
  const currentTesti = TESTIMONIALS[testiIdx];

  useEffect(() => {
    if (testiPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setTestiIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [testiPaused]);

  const [openPopover, setOpenPopover] = useState<DropdownKind>(null);
  const formContainerRef = useRef<HTMLFormElement | null>(null);
  const alertDialogRef = useRef<HTMLDialogElement | null>(null);

  const todayStr = useMemo(() => getTodayString(), []);
  const nowDate = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(nowDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(nowDate.getMonth());

  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const selectedPackage =
    CARE_PACKAGES.find((p) => p.id === selectedPackageId) ?? CARE_PACKAGES[0];
  const selectedVehicle =
    VEHICLE_TYPES.find((v) => v.id === selectedVehicleId) ?? VEHICLE_TYPES[0];

  const estimatedPrice = getPackagePrice(selectedPackage, selectedVehicle.id);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        formContainerRef.current &&
        !formContainerRef.current.contains(e.target as Node)
      ) {
        setOpenPopover(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    const dialog = alertDialogRef.current;
    if (!dialog) return;
    if (customAlert) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [customAlert]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; dateStr: string | null }> = [];
    for (let i = 0; i < firstDay; i++) cells.push({ day: null, dateStr: null });
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ day: d, dateStr: toDateString(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!customerName.trim()) {
      nextErrors.name = 'Nama pelanggan wajib diisi.';
    }
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Masukkan nomor WhatsApp yang valid.';
    }
    if (!reservationDate) {
      nextErrors.date = 'Silakan pilih tanggal reservasi Anda terlebih dahulu.';
    } else if (reservationDate < todayStr) {
      nextErrors.date = 'Tanggal reservasi tidak boleh di masa lalu.';
    }
    if (!reservationTime) {
      nextErrors.time = 'Silakan pilih jam reservasi Anda.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setRequestSent(false);
      if (nextErrors.name) {
        setCustomAlert({
          title: 'Nama belum diisi',
          message: nextErrors.name,
          target: 'name',
        });
      } else if (nextErrors.phone) {
        setCustomAlert({
          title: 'Nomor WhatsApp belum valid',
          message: nextErrors.phone,
          target: 'phone',
        });
      } else if (nextErrors.date) {
        setCustomAlert({
          title: 'Tanggal belum dipilih',
          message: nextErrors.date,
          target: 'date',
        });
      } else if (nextErrors.time) {
        setCustomAlert({
          title: 'Jam kedatangan belum dipilih',
          message: nextErrors.time,
          target: 'time',
        });
      }
      return;
    }

    setErrors({});
    setRequestSent(true);

    const noteText = notes.trim() || '-';
    const message = [
      `Halo ${BUSINESS_INFO.name}, saya ingin reservasi.`,
      '',
      `Nama: ${customerName.trim()}`,
      `No. WhatsApp: ${customerPhone.trim()}`,
      `Layanan: ${selectedService.name}`,
      `Paket: ${selectedPackage.name}`,
      `Kendaraan: ${selectedVehicle.label}`,
      `Tanggal: ${formatDateId(reservationDate)}`,
      `Jam: ${reservationTime} WIB`,
      `Catatan: ${noteText}`,
      '',
      'Mohon konfirmasi ketersediaan jadwal. Terima kasih.',
    ].join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="reservasi"
      className="border-t border-[#13171B]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Heading + Customer Quote + Workshop Location */}
          <div id="lokasi" className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#13171B] sm:text-4xl">
                Mobil Anda sudah lama tidak dirawat?
              </h2>
              <p className="mt-2.5 text-base leading-[1.55] text-[#55606E]">
                Kirim detail kendaraan lewat form di samping, admin kami akan konfirmasi jadwal pengerjaan via WhatsApp.
              </p>
            </div>

            {/* Auto-Moving Editorial Testimonial Block (pauses on hover/focus) */}
            <div
              id="testimoni"
              onMouseEnter={() => setTestiPaused(true)}
              onMouseLeave={() => setTestiPaused(false)}
              onFocus={() => setTestiPaused(true)}
              onBlur={() => setTestiPaused(false)}
              className="overflow-hidden rounded-xl border border-[#13171B]/12 bg-[#F5F6F8] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Rating ${currentTesti.rating} dari 5`}
                >
                  {Array.from({ length: currentTesti.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#F5C518] text-[#F5C518]"
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setTestiIdx(
                        (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    aria-label="Ulasan sebelumnya"
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-[#13171B]/15 bg-white text-[#13171B] hover:bg-[#EEF0EF] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTestiIdx((i) => (i + 1) % TESTIMONIALS.length)
                    }
                    aria-label="Ulasan berikutnya"
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-[#13171B]/15 bg-white text-[#13171B] hover:bg-[#EEF0EF] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div key={currentTesti.id} className="animate-quote-slide">
                <blockquote className="mt-3 text-sm leading-relaxed text-[#13171B]">
                  &ldquo;{currentTesti.quote}&rdquo;
                </blockquote>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#13171B]/10 pt-3 text-xs">
                  <span className="font-bold text-[#13171B]">
                    {currentTesti.name}{' '}
                    <span className="font-normal text-[#55606E]">
                      — {currentTesti.vehicle}
                    </span>
                  </span>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#1747C9] hover:underline"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Workshop Info & Map */}
            <div className="space-y-4">
              <ul className="space-y-3 text-sm text-[#13171B]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1747C9]" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#1747C9]" />
                  <span>{BUSINESS_INFO.operationalHours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#1747C9]" />
                  <a
                    href={buildWhatsAppUrl(
                      `Halo ${BUSINESS_INFO.name}, saya ingin menanyakan jadwal salon mobil.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#1747C9] hover:underline"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </li>
              </ul>

              <div className="overflow-hidden rounded-xl border border-[#13171B]/10 bg-white">
                <iframe
                  title="Peta Lokasi Clean N Care Semarang"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-44 w-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Reservation Form Panel */}
          <form
            ref={formContainerRef}
            onSubmit={handleSubmit}
            noValidate
            className="overflow-hidden rounded-xl border border-[#13171B]/15 bg-white shadow-xs lg:col-span-7"
          >
            <div className="h-1 w-full bg-[#1747C9]" />
            <div className="p-5 sm:p-8">
            <div className="border-b border-[#13171B]/10 pb-4">
              <h3 className="text-2xl font-extrabold text-[#13171B]">
                Reservasi
              </h3>
              <p className="mt-1 text-sm text-[#55606E]">
                Isi data berikut untuk mengirim permintaan jadwal ke WhatsApp admin.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {/* Name & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-bold text-[#13171B]"
                  >
                    Nama Pelanggan *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#13171B]/20 bg-[#EEF0EF]/40 px-3.5 py-2 text-sm text-[#13171B] focus:border-[#1747C9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1747C9]/20"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-bold text-[#13171B]"
                  >
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="Contoh: 0812-3456-7890"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#13171B]/20 bg-[#EEF0EF]/40 px-3.5 py-2 text-sm text-[#13171B] focus:border-[#1747C9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1747C9]/20"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Custom Dropdowns: Layanan & Paket */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative">
                  <span className="block text-xs font-bold text-[#13171B]">
                    Layanan
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPopover((p) => (p === 'service' ? null : 'service'))
                    }
                    className="mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#13171B]/20 bg-[#EEF0EF]/40 px-3.5 py-2 text-left text-sm font-semibold text-[#13171B] transition hover:border-[#1747C9] cursor-pointer"
                  >
                    <span className="truncate">{selectedService.name}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#55606E] transition-transform ${
                        openPopover === 'service' ? 'rotate-180 text-[#1747C9]' : ''
                      }`}
                    />
                  </button>

                  {openPopover === 'service' && (
                    <div className="custom-scrollbar absolute left-0 right-0 z-30 mt-1 max-h-60 overflow-y-auto rounded-lg border border-[#13171B]/15 bg-white p-1 shadow-xl">
                      {SERVICES.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            onChangeServiceId(svc.id);
                            setOpenPopover(null);
                          }}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition cursor-pointer ${
                            svc.id === selectedService.id
                              ? 'bg-[#EEF0EF] font-bold text-[#1747C9]'
                              : 'text-[#13171B] hover:bg-[#EEF0EF]/60'
                          }`}
                        >
                          <span>{svc.name}</span>
                          {svc.id === selectedService.id && (
                            <Check className="h-4 w-4 text-[#1747C9]" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative">
                  <span className="block text-xs font-bold text-[#13171B]">
                    Paket Perawatan
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPopover((p) => (p === 'package' ? null : 'package'))
                    }
                    className="mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#13171B]/20 bg-[#EEF0EF]/40 px-3.5 py-2 text-left text-sm font-semibold text-[#13171B] transition hover:border-[#1747C9] cursor-pointer"
                  >
                    <span className="truncate">
                      {selectedPackage.name} ({formatRupiah(estimatedPrice)})
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#55606E] transition-transform ${
                        openPopover === 'package' ? 'rotate-180 text-[#1747C9]' : ''
                      }`}
                    />
                  </button>

                  {openPopover === 'package' && (
                    <div className="custom-scrollbar absolute left-0 right-0 z-30 mt-1 max-h-60 overflow-y-auto rounded-lg border border-[#13171B]/15 bg-white p-1 shadow-xl">
                      {CARE_PACKAGES.map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => {
                            onChangePackageId(pkg.id);
                            setOpenPopover(null);
                          }}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition cursor-pointer ${
                            pkg.id === selectedPackage.id
                              ? 'bg-[#EEF0EF] font-bold text-[#1747C9]'
                              : 'text-[#13171B] hover:bg-[#EEF0EF]/60'
                          }`}
                        >
                          <span>{pkg.name}</span>
                          <span className="text-xs font-bold text-[#1747C9]">
                            {formatRupiah(getPackagePrice(pkg, selectedVehicle.id))}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Vehicle Pills */}
              <div>
                <span className="block text-xs font-bold text-[#13171B]">
                  Jenis Kendaraan
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {VEHICLE_TYPES.map((v) => {
                    const active = v.id === selectedVehicle.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => onChangeVehicleId(v.id)}
                        className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer ${
                          active
                            ? 'bg-[#1B2128] text-white'
                            : 'border border-[#13171B]/15 bg-[#EEF0EF]/40 text-[#13171B] hover:border-[#1747C9]'
                        }`}
                      >
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative">
                  <span className="block text-xs font-bold text-[#13171B]">
                    Tanggal *
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPopover((p) => (p === 'calendar' ? null : 'calendar'))
                    }
                    className={`mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border bg-[#EEF0EF]/40 px-3.5 py-2 text-left text-sm transition cursor-pointer ${
                      errors.date
                        ? 'border-red-500'
                        : 'border-[#13171B]/20 hover:border-[#1747C9]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <CalendarIcon className="h-4 w-4 shrink-0 text-[#1747C9]" />
                      <span
                        className={
                          reservationDate
                            ? 'font-semibold text-[#13171B]'
                            : 'text-[#55606E]'
                        }
                      >
                        {reservationDate
                          ? formatDateId(reservationDate)
                          : 'Pilih Tanggal'}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#55606E] transition-transform ${
                        openPopover === 'calendar' ? 'rotate-180 text-[#1747C9]' : ''
                      }`}
                    />
                  </button>

                  {openPopover === 'calendar' && (
                    <div className="absolute left-0 right-0 z-30 mt-2 w-full rounded-xl border border-[#13171B]/15 bg-white p-3.5 shadow-xl sm:w-80 sm:p-4">
                      <div className="flex items-center justify-between pb-3">
                        <button
                          type="button"
                          onClick={() => {
                            if (viewMonth === 0) {
                              setViewMonth(11);
                              setViewYear((y) => y - 1);
                            } else {
                              setViewMonth((m) => m - 1);
                            }
                          }}
                          aria-label="Bulan sebelumnya"
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#13171B]/10 text-[#13171B] hover:bg-[#EEF0EF] cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-bold text-[#13171B]">
                          {MONTH_NAMES_ID[viewMonth]} {viewYear}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (viewMonth === 11) {
                              setViewMonth(0);
                              setViewYear((y) => y + 1);
                            } else {
                              setViewMonth((m) => m + 1);
                            }
                          }}
                          aria-label="Bulan berikutnya"
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#13171B]/10 text-[#13171B] hover:bg-[#EEF0EF] cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#55606E]">
                        {DAY_NAMES_ID.map((d) => (
                          <div key={d} className="py-1">
                            {d}
                          </div>
                        ))}
                      </div>

                      <div className="mt-1 grid grid-cols-7 gap-1">
                        {calendarDays.map((cell, idx) => {
                          if (!cell.day || !cell.dateStr) {
                            return <div key={`empty-${idx}`} />;
                          }
                          const isPast = cell.dateStr < todayStr;
                          const isSelected = cell.dateStr === reservationDate;
                          const isToday = cell.dateStr === todayStr;

                          return (
                            <button
                              key={cell.dateStr}
                              type="button"
                              disabled={isPast}
                              onClick={() => {
                                setReservationDate(cell.dateStr!);
                                setErrors((prev) => ({ ...prev, date: '' }));
                                setOpenPopover(null);
                              }}
                              className={`flex h-9 w-full items-center justify-center rounded-md text-xs font-semibold transition ${
                                isPast
                                  ? 'cursor-not-allowed text-[#55606E]/35'
                                  : isSelected
                                    ? 'bg-[#1747C9] text-white cursor-pointer'
                                    : isToday
                                      ? 'border border-[#1747C9] text-[#1747C9] hover:bg-[#EEF0EF] cursor-pointer'
                                      : 'text-[#13171B] hover:bg-[#EEF0EF] cursor-pointer'
                              }`}
                            >
                              {cell.day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {errors.date && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-bold text-[#13171B]">
                    Jam (WIB) *
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {TIME_SLOTS.map((slot) => {
                      const active = reservationTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setReservationTime(slot);
                            setErrors((prev) => ({ ...prev, time: '' }));
                          }}
                          className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-bold transition cursor-pointer ${
                            active
                              ? 'bg-[#1747C9] text-white'
                              : 'border border-[#13171B]/15 bg-[#EEF0EF]/40 text-[#13171B] hover:border-[#1747C9]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.time && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              {/* Car Model / Notes */}
              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-bold text-[#13171B]"
                >
                  Mobil &amp; Catatan (Opsional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Toyota Camry hitam, fokus baret halus di pintu kanan"
                  className="mt-1.5 w-full resize-none rounded-lg border border-[#13171B]/20 bg-[#EEF0EF]/40 px-3.5 py-2 text-sm text-[#13171B] focus:border-[#1747C9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1747C9]/20"
                />
              </div>

              {/* Summary Strip */}
              <div className="rounded-lg border border-[#13171B]/10 bg-[#EEF0EF]/55 p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[#13171B]">
                    {selectedService.name} &bull; {selectedPackage.name} ({selectedVehicle.label})
                  </span>
                  <span className="text-sm font-extrabold text-[#1747C9]">
                    Estimasi {formatRupiah(estimatedPrice)}
                  </span>
                </div>
                <p className="mt-1 text-[#55606E]">
                  {reservationDate ? formatDateId(reservationDate) : 'Tanggal belum dipilih'}
                  {reservationTime ? ` • ${reservationTime} WIB` : ''} — Konfirmasi jadwal dilakukan admin via WhatsApp.
                </p>
              </div>

              {requestSent && (
                <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Pesan reservasi disiapkan di WhatsApp. Silakan kirim untuk konfirmasi admin.
                  </span>
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#1747C9] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1239A6] cursor-pointer sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Kirim lewat WhatsApp</span>
              </button>
            </div>
            </div>
          </form>
        </div>
      </div>

      {/* Clean Left-Aligned Workshop Validation Dialog */}
      <dialog
        ref={alertDialogRef}
        onClose={() => setCustomAlert(null)}
        onClick={(e) => {
          if (e.target === alertDialogRef.current) setCustomAlert(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-xl border border-[#13171B]/15 bg-white p-0 text-[#13171B] shadow-2xl"
      >
        {customAlert && (
          <div className="border-l-4 border-[#F5C518] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#1747C9]" />
                <h3 className="text-lg font-extrabold text-[#13171B]">
                  {customAlert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setCustomAlert(null)}
                aria-label="Tutup peringatan"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#55606E] transition hover:bg-[#EEF0EF] hover:text-[#13171B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1747C9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#55606E]">
              {customAlert.message}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#13171B]/10 pt-4">
              <button
                type="button"
                onClick={() => setCustomAlert(null)}
                className="min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold text-[#55606E] transition hover:bg-[#EEF0EF] hover:text-[#13171B] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const t = customAlert.target;
                  setCustomAlert(null);
                  if (t === 'date') setOpenPopover('calendar');
                  if (t === 'name') document.getElementById('res-name')?.focus();
                  if (t === 'phone') document.getElementById('res-phone')?.focus();
                }}
                className="min-h-[40px] rounded-lg bg-[#1747C9] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#1239A6] cursor-pointer"
              >
                {customAlert.target === 'date' ? 'Pilih Tanggal' : 'Lengkapi Sekarang'}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
