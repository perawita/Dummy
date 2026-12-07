import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Minus,
  Plus,
  Check,
  AlertCircle,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { TRANSPORT_SERVICES } from '../data/services';
import { TOUR_PACKAGES } from '../data/packages';

interface BookingAndContactSectionProps {
  preselectedService: string;
  preselectedRoute: string;
  preselectedNotes: string;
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

function toDateString(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function getTodayString(): string {
  const n = new Date();
  return toDateString(n.getFullYear(), n.getMonth(), n.getDate());
}

function formatDateId(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d} ${MONTH_NAMES_ID[m - 1]} ${y}`;
}

export const BookingAndContactSection: React.FC<
  BookingAndContactSectionProps
> = ({ preselectedService, preselectedRoute, preselectedNotes }) => {
  const serviceOptions = useMemo(
    () => [
      ...TRANSPORT_SERVICES.map((s) => s.name),
      ...TOUR_PACKAGES.map((p) => p.name),
    ],
    []
  );

  const [serviceType, setServiceType] = useState<string>(serviceOptions[0]);
  const [routeText, setRouteText] = useState<string>('');
  const [travelDate, setTravelDate] = useState<string>('');
  const [passengers, setPassengers] = useState<number>(2);
  const [extraNotes, setExtraNotes] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alertInfo, setAlertInfo] = useState<{
    title: string;
    message: string;
    target: 'route' | 'date';
  } | null>(null);

  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const alertRef = useRef<HTMLDialogElement | null>(null);

  const todayStr = useMemo(() => getTodayString(), []);
  const nowDate = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(nowDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(nowDate.getMonth());

  useEffect(() => {
    if (preselectedService) setServiceType(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedRoute) setRouteText(preselectedRoute);
  }, [preselectedRoute]);

  useEffect(() => {
    if (preselectedNotes) setExtraNotes(preselectedNotes);
  }, [preselectedNotes]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setServiceDropdownOpen(false);
        setCalendarOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServiceDropdownOpen(false);
        setCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    const dialog = alertRef.current;
    if (!dialog) return;
    if (alertInfo) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [alertInfo]);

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

    if (!routeText.trim()) {
      nextErrors.route = 'Silakan tuliskan rute atau tujuan perjalanan Anda.';
    }
    if (!travelDate) {
      nextErrors.date = 'Silakan pilih tanggal perjalanan terlebih dahulu.';
    } else if (travelDate < todayStr) {
      nextErrors.date = 'Tanggal perjalanan tidak boleh di masa lalu.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.route) {
        setAlertInfo({
          title: 'Rute perjalanan belum diisi',
          message: nextErrors.route,
          target: 'route',
        });
      } else if (nextErrors.date) {
        setAlertInfo({
          title: 'Tanggal belum dipilih',
          message: nextErrors.date,
          target: 'date',
        });
      }
      return;
    }

    setErrors({});

    const message = [
      `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan perjalanan.`,
      '',
      `Jenis layanan: ${serviceType}`,
      `Rute perjalanan: ${routeText.trim()}`,
      `Tanggal perjalanan: ${formatDateId(travelDate)}`,
      `Jumlah penumpang: ${passengers} orang`,
      `Durasi atau kebutuhan tambahan: ${extraNotes.trim() || '-'}`,
      '',
      'Mohon informasi ketersediaan dan harganya. Terima kasih.',
    ].join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="kontak"
      className="border-t border-[#0D4C6B]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Contact Info & Map */}
          <div className="flex flex-col justify-between rounded-lg border border-[#0D4C6B]/12 bg-[#F0F7FA] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0D4C6B]">
                Kontak &amp; Pemesanan
              </h2>
              <p className="mt-2.5 text-sm leading-[1.6] text-[#5B6B79] sm:text-base">
                Hubungi admin langsung melalui WhatsApp untuk menanyakan ketersediaan armada, rute perjalanan, dan estimasi tarif.
              </p>

              <ul className="mt-6 space-y-3.5 text-xs text-[#1E293B] sm:text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <a
                    href={buildWhatsAppUrl(
                      `Halo ${BUSINESS_INFO.name}, saya ingin berkonsultasi mengenai perjalanan.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0D4C6B] hover:text-[#0EA5E9]"
                  >
                    {BUSINESS_INFO.whatsappDisplay} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{BUSINESS_INFO.operationalArea}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{BUSINESS_INFO.operationalHours}</span>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <div className="overflow-hidden rounded-lg border border-[#0D4C6B]/12 bg-white">
                <iframe
                  title={`Peta Area Operasional ${BUSINESS_INFO.name}`}
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-44 w-full border-0"
                />
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#0D4C6B]/15 bg-white px-4 py-2 text-xs font-bold text-[#0D4C6B] transition hover:border-[#0EA5E9]"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#0EA5E9]" />
              </a>
            </div>
          </div>

          {/* Right Column: Custom WhatsApp Booking Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="relative flex flex-col justify-between rounded-lg border border-[#0D4C6B]/15 bg-white lg:col-span-7"
          >
            <div>
              <div className="h-1.5 w-full rounded-t-lg bg-[#F59E0B]" />
              <div className="p-5 sm:p-8">
                <h3 className="text-2xl font-extrabold text-[#0D4C6B]">
                  Pesan via WhatsApp
                </h3>
                <p className="mt-1 text-sm text-[#5B6B79]">
                  Lengkapi detail perjalanan berikut agar admin dapat langsung memeriksa ketersediaan armada dan harga.
                </p>

                <div className="mt-5 space-y-4">
                  {/* 1. Custom Service Dropdown */}
                  <div className="relative">
                    <span className="block text-xs font-bold text-[#0D4C6B]">
                      Jenis Layanan / Paket
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setServiceDropdownOpen((p) => !p);
                        setCalendarOpen(false);
                      }}
                      className="mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#0D4C6B]/20 bg-[#F0F7FA]/60 px-3.5 py-2 text-left text-sm font-semibold text-[#1E293B] transition hover:border-[#0EA5E9] cursor-pointer"
                    >
                      <span className="truncate">{serviceType}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5B6B79] transition-transform ${
                          serviceDropdownOpen ? 'rotate-180 text-[#0EA5E9]' : ''
                        }`}
                      />
                    </button>

                    {serviceDropdownOpen && (
                      <div className="custom-scrollbar absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto rounded-lg border border-[#0D4C6B]/15 bg-white p-1.5 shadow-xl">
                        {serviceOptions.map((opt) => {
                          const selected = serviceType === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setServiceType(opt);
                                setServiceDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition cursor-pointer ${
                                selected
                                  ? 'bg-[#F0F7FA] font-bold text-[#0D4C6B]'
                                  : 'text-[#1E293B] hover:bg-[#F0F7FA]/70'
                              }`}
                            >
                              <span className="truncate">{opt}</span>
                              {selected && (
                                <Check className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* 2. Route */}
                  <div>
                    <label
                      htmlFor="travel-route"
                      className="block text-xs font-bold text-[#0D4C6B]"
                    >
                      Rute Perjalanan (Asal &rarr; Tujuan) *
                    </label>
                    <input
                      id="travel-route"
                      type="text"
                      value={routeText}
                      onChange={(e) => {
                        setRouteText(e.target.value);
                        setErrors((prev) => ({ ...prev, route: '' }));
                      }}
                      placeholder="Contoh: Bandara -> Hotel Pusat Kota"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#0D4C6B]/20 bg-[#F0F7FA]/60 px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#0EA5E9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
                    />
                    {errors.route && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.route}
                      </p>
                    )}
                  </div>

                  {/* 3. Custom Calendar Date & 4. Passenger Stepper */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="relative">
                      <span className="block text-xs font-bold text-[#0D4C6B]">
                        Tanggal Perjalanan *
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarOpen((p) => !p);
                          setServiceDropdownOpen(false);
                        }}
                        className={`mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border bg-[#F0F7FA]/60 px-3.5 py-2 text-left text-sm transition cursor-pointer ${
                          errors.date
                            ? 'border-red-500'
                            : 'border-[#0D4C6B]/20 hover:border-[#0EA5E9]'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <CalendarIcon className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
                          <span
                            className={
                              travelDate
                                ? 'font-semibold text-[#0D4C6B]'
                                : 'text-[#5B6B79]'
                            }
                          >
                            {travelDate
                              ? formatDateId(travelDate)
                              : 'Pilih Tanggal'}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#5B6B79] transition-transform ${
                            calendarOpen ? 'rotate-180 text-[#0EA5E9]' : ''
                          }`}
                        />
                      </button>

                      {calendarOpen && (
                        <div className="absolute left-0 right-0 top-full z-50 mt-2 w-full rounded-xl border border-[#0D4C6B]/20 bg-white p-3.5 shadow-2xl sm:w-80 sm:p-4">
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
                              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#0D4C6B]/10 text-[#0D4C6B] hover:bg-[#F0F7FA] cursor-pointer"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <span className="text-sm font-bold text-[#0D4C6B]">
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
                              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#0D4C6B]/10 text-[#0D4C6B] hover:bg-[#F0F7FA] cursor-pointer"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#5B6B79]">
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
                              const isSelected = cell.dateStr === travelDate;
                              const isToday = cell.dateStr === todayStr;

                              return (
                                <button
                                  key={cell.dateStr}
                                  type="button"
                                  disabled={isPast}
                                  onClick={() => {
                                    setTravelDate(cell.dateStr!);
                                    setErrors((prev) => ({
                                      ...prev,
                                      date: '',
                                    }));
                                    setCalendarOpen(false);
                                  }}
                                  className={`flex h-9 w-full items-center justify-center rounded-md text-xs font-semibold transition ${
                                    isPast
                                      ? 'cursor-not-allowed text-[#5B6B79]/35'
                                      : isSelected
                                        ? 'bg-[#0D4C6B] text-white cursor-pointer'
                                        : isToday
                                          ? 'border border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#F0F7FA] cursor-pointer'
                                          : 'text-[#1E293B] hover:bg-[#F0F7FA] cursor-pointer'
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

                    {/* Passenger Stepper */}
                    <div>
                      <span className="block text-xs font-bold text-[#0D4C6B]">
                        Jumlah Penumpang
                      </span>
                      <div className="mt-1.5 flex min-h-[44px] items-center rounded-lg border border-[#0D4C6B]/20 bg-[#F0F7FA]/60 p-1">
                        <button
                          type="button"
                          onClick={() =>
                            setPassengers((p) => Math.max(1, p - 1))
                          }
                          aria-label="Kurangi penumpang"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[#0D4C6B] shadow-xs hover:bg-[#F0F7FA] cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>

                        <input
                          type="number"
                          min={1}
                          value={passengers}
                          onChange={(e) =>
                            setPassengers(
                              Math.max(1, parseInt(e.target.value, 10) || 1)
                            )
                          }
                          aria-label="Jumlah penumpang"
                          className="w-full bg-transparent text-center text-sm font-bold text-[#0D4C6B] focus:outline-none"
                        />

                        <button
                          type="button"
                          onClick={() => setPassengers((p) => p + 1)}
                          aria-label="Tambah penumpang"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[#0D4C6B] shadow-xs hover:bg-[#F0F7FA] cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 5. Extra Notes */}
                  <div>
                    <label
                      htmlFor="travel-notes"
                      className="block text-xs font-bold text-[#0D4C6B]"
                    >
                      Durasi atau Kebutuhan Tambahan (Opsional)
                    </label>
                    <textarea
                      id="travel-notes"
                      rows={3}
                      value={extraNotes}
                      onChange={(e) => setExtraNotes(e.target.value)}
                      placeholder="Contoh: jam penjemputan 07.00, membawa 3 koper besar, atau request armada Innova..."
                      className="mt-1.5 w-full resize-none rounded-lg border border-[#0D4C6B]/20 bg-[#F0F7FA]/60 px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0EA5E9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-3.5 text-sm font-bold text-[#0D4C6B] transition hover:bg-[#D97706] hover:text-white cursor-pointer sm:text-base"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Kirim Pertanyaan via WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Left-Aligned Validation Modal */}
      <dialog
        ref={alertRef}
        onClose={() => setAlertInfo(null)}
        onClick={(e) => {
          if (e.target === alertRef.current) setAlertInfo(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-xl border border-[#0D4C6B]/15 bg-white p-0 text-[#1E293B] shadow-2xl"
      >
        {alertInfo && (
          <div className="border-l-4 border-[#F59E0B] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#F59E0B]" />
                <h3 className="text-lg font-extrabold text-[#0D4C6B]">
                  {alertInfo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAlertInfo(null)}
                aria-label="Tutup peringatan"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5B6B79] hover:bg-[#F0F7FA] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#5B6B79]">
              {alertInfo.message}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#0D4C6B]/10 pt-4">
              <button
                type="button"
                onClick={() => setAlertInfo(null)}
                className="min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold text-[#5B6B79] hover:bg-[#F0F7FA] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const t = alertInfo.target;
                  setAlertInfo(null);
                  if (t === 'date') setCalendarOpen(true);
                  if (t === 'route')
                    document.getElementById('travel-route')?.focus();
                }}
                className="min-h-[40px] rounded-lg bg-[#0D4C6B] px-5 py-2 text-sm font-bold text-white hover:bg-[#11698E] cursor-pointer"
              >
                {alertInfo.target === 'date'
                  ? 'Pilih Tanggal'
                  : 'Isi Rute'}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
