import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Check,
  Utensils,
  FileText,
  X,
} from 'lucide-react';
import {
  CATERING_PACKAGES,
  PACKAGE_CATEGORIES,
  type CateringPackage,
} from '../data/packages';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/business';

interface OrderCalculatorSectionProps {
  selectedPackageId: string;
  onChangePackageId: (id: string) => void;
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

const QUICK_NOTE_CHIPS = [
  'Sambal dipisah',
  'Tidak terlalu pedas',
  'Kirim pagi (08.00 WIB)',
  'Sertakan kartu ucapan',
];

function toDateString(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getTodayDateString(): string {
  const now = new Date();
  return toDateString(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatIndonesianDate(dateString: string): string {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;
  return `${day} ${MONTH_NAMES_ID[month - 1]} ${year}`;
}

export const OrderCalculatorSection: React.FC<OrderCalculatorSectionProps> = ({
  selectedPackageId,
  onChangePackageId,
}) => {
  const selectedPackage: CateringPackage = useMemo(() => {
    return (
      CATERING_PACKAGES.find((p) => p.id === selectedPackageId) ??
      CATERING_PACKAGES[0]
    );
  }, [selectedPackageId]);

  const [quantity, setQuantity] = useState<number>(selectedPackage.minOrder);
  const [eventDate, setEventDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<{
    quantity?: string;
    date?: string;
  }>({});
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [customAlert, setCustomAlert] = useState<{
    title: string;
    message: string;
    focusTarget: 'date' | 'quantity';
  } | null>(null);
  const alertDialogRef = useRef<HTMLDialogElement | null>(null);

  // Custom Package Dropdown state
  const [pkgDropdownOpen, setPkgDropdownOpen] = useState(false);
  const pkgDropdownRef = useRef<HTMLDivElement | null>(null);

  // Custom Calendar Popover state
  const todayStr = useMemo(() => getTodayDateString(), []);
  const nowDate = useMemo(() => new Date(), []);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [viewYear, setViewYear] = useState(nowDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(nowDate.getMonth());
  const calendarRef = useRef<HTMLDivElement | null>(null);

  // Close custom popovers on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        pkgDropdownRef.current &&
        !pkgDropdownRef.current.contains(e.target as Node)
      ) {
        setPkgDropdownOpen(false);
      }
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node)
      ) {
        setCalendarOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPkgDropdownOpen(false);
        setCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Sync custom alert <dialog>
  useEffect(() => {
    const dialog = alertDialogRef.current;
    if (!dialog) return;
    if (customAlert) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [customAlert]);

  // Sync quantity if package changes from outside (e.g., Catalog card click)
  useEffect(() => {
    setQuantity((prev) =>
      prev < selectedPackage.minOrder ? selectedPackage.minOrder : prev
    );
  }, [selectedPackage]);

  const handlePackageChange = (newId: string) => {
    onChangePackageId(newId);
    const nextPkg = CATERING_PACKAGES.find((p) => p.id === newId);
    if (nextPkg && quantity < nextPkg.minOrder) {
      setQuantity(nextPkg.minOrder);
    }
    setPkgDropdownOpen(false);
    setErrors((prev) => ({ ...prev, quantity: undefined }));
    setSubmittedSuccess(false);
  };

  const handleQuantityChange = (nextVal: number) => {
    const safeVal = Number.isNaN(nextVal) ? 0 : Math.max(0, nextVal);
    setQuantity(safeVal);
    if (safeVal >= selectedPackage.minOrder) {
      setErrors((prev) => ({ ...prev, quantity: undefined }));
    }
    setSubmittedSuccess(false);
  };

  const handleAddQuickNote = (chip: string) => {
    setNotes((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return chip;
      if (trimmed.toLowerCase().includes(chip.toLowerCase())) return prev;
      return `${trimmed}, ${chip}`;
    });
  };

  // Quantity quick presets
  const quantityPresets = useMemo(() => {
    const min = selectedPackage.minOrder;
    const raw =
      min === 1
        ? [1, 2, 3, 5]
        : [min, Math.max(min + 10, 25), 50, 100];
    return Array.from(new Set(raw)).sort((a, b) => a - b);
  }, [selectedPackage.minOrder]);

  // Calendar grid days
  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; dateStr: string | null }> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, dateStr: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, dateStr: toDateString(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const totalEstimate = selectedPackage.price * Math.max(0, quantity);
  const selectedCategoryLabel =
    PACKAGE_CATEGORIES.find((c) => c.id === selectedPackage.category)?.label ??
    '';

  const validateAndSend = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { quantity?: string; date?: string } = {};

    if (!quantity || quantity < selectedPackage.minOrder) {
      nextErrors.quantity = `Minimal pemesanan untuk ${selectedPackage.name} adalah ${selectedPackage.minOrder} ${selectedPackage.unit}.`;
    }

    if (!eventDate) {
      nextErrors.date = 'Silakan pilih tanggal acara Anda terlebih dahulu.';
    } else if (eventDate < todayStr) {
      nextErrors.date = 'Tanggal acara tidak boleh di masa lalu.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedSuccess(false);
      if (nextErrors.date) {
        setCustomAlert({
          title: 'Tanggal Acara Belum Dipilih',
          message: nextErrors.date,
          focusTarget: 'date',
        });
      } else if (nextErrors.quantity) {
        setCustomAlert({
          title: 'Jumlah Pesanan Belum Sesuai',
          message: nextErrors.quantity,
          focusTarget: 'quantity',
        });
      }
      return;
    }

    setErrors({});
    setSubmittedSuccess(true);

    const formattedDate = formatIndonesianDate(eventDate);
    const noteText =
      notes.trim() || 'Mohon informasi ketersediaan dan konfirmasi pesanan.';

    const message = [
      `Halo ${BUSINESS_INFO.name}, saya ingin melakukan pemesanan.`,
      '',
      'Detail Pesanan:',
      `- Paket: ${selectedPackage.name}`,
      `- Harga: ${formatRupiah(selectedPackage.price)}`,
      `- Jumlah: ${quantity} ${selectedPackage.unit}`,
      `- Tanggal Acara: ${formattedDate}`,
      `- Total Estimasi: ${formatRupiah(totalEstimate)}`,
      '',
      'Catatan:',
      noteText,
      '',
      'Terima kasih.',
    ].join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kalkulator" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D5E4CE] bg-[#EDF5EA] p-4 shadow-sm sm:p-8 lg:p-12">
          {/* Centered Symmetric Header */}
          <div className="mx-auto max-w-2xl border-b border-[#173D25]/10 pb-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#27833B]">
              Pesan Sekarang
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#173D25] sm:text-4xl">
              Kalkulator Pesanan
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#526052] sm:text-base">
              Pilih paket, atur jumlah porsi, dan tentukan tanggal acara untuk menghitung estimasi biaya serta mengirim pesanan langsung ke WhatsApp.
            </p>
          </div>

          {/* Symmetric 2-Column Equal-Height Grid */}
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Left: Custom Form Fields */}
            <form
              onSubmit={validateAndSend}
              noValidate
              className="flex flex-col justify-between rounded-2xl border border-[#173D25]/10 bg-white p-5 shadow-sm sm:p-7"
            >
              <div className="space-y-5">
                {/* 1. Custom Package Selector Dropdown */}
                <div ref={pkgDropdownRef} className="relative">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#173D25]">
                    <Utensils className="h-3.5 w-3.5 text-[#27833B]" />
                    <span>1. Jenis Paket Catering</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setPkgDropdownOpen((prev) => !prev);
                      setCalendarOpen(false);
                    }}
                    aria-expanded={pkgDropdownOpen}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                      pkgDropdownOpen
                        ? 'border-[#27833B] bg-white ring-4 ring-[#27833B]/15'
                        : 'border-[#173D25]/15 bg-[#FFF9F1] hover:border-[#27833B]/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={selectedPackage.image}
                        alt={selectedPackage.name}
                        className="h-11 w-11 shrink-0 rounded-xl object-cover ring-1 ring-[#173D25]/10"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-bold text-[#173D25] sm:text-base">
                            {selectedPackage.name}
                          </span>
                          <span className="hidden rounded-full bg-[#EDF5EA] px-2 py-0.5 text-[10px] font-semibold text-[#27833B] sm:inline-block">
                            {selectedCategoryLabel}
                          </span>
                        </div>
                        <p className="truncate text-xs text-[#526052]">
                          {formatRupiah(selectedPackage.price)} / {selectedPackage.unit} • Min. {selectedPackage.minOrder} {selectedPackage.unit}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#526052] transition-transform duration-200 ${
                        pkgDropdownOpen ? 'rotate-180 text-[#27833B]' : ''
                      }`}
                    />
                  </button>

                  {pkgDropdownOpen && (
                    <div className="custom-scrollbar absolute left-0 right-0 z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-[#173D25]/15 bg-white p-2 shadow-xl shadow-[#173D25]/15">
                      {PACKAGE_CATEGORIES.map((category) => {
                        const pkgsInCat = CATERING_PACKAGES.filter(
                          (p) => p.category === category.id
                        );
                        return (
                          <div key={category.id} className="mb-2 last:mb-0">
                            <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#27833B]">
                              {category.label}
                            </div>
                            <div className="space-y-1">
                              {pkgsInCat.map((pkg) => {
                                const isSelected = pkg.id === selectedPackage.id;
                                return (
                                  <button
                                    key={pkg.id}
                                    type="button"
                                    onClick={() => handlePackageChange(pkg.id)}
                                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition cursor-pointer ${
                                      isSelected
                                        ? 'bg-[#EDF5EA] text-[#173D25]'
                                        : 'hover:bg-[#FFF9F1] text-[#202820]'
                                    }`}
                                  >
                                    <div className="flex min-w-0 items-center gap-3">
                                      <img
                                        src={pkg.image}
                                        alt={pkg.name}
                                        className="h-9 w-9 shrink-0 rounded-lg object-cover"
                                      />
                                      <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold">
                                          {pkg.name}
                                        </p>
                                        <p className="truncate text-xs text-[#526052]">
                                          {pkg.shortDesc}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2">
                                      <span className="text-xs font-bold text-[#173D25]">
                                        {formatRupiah(pkg.price)}
                                        <span className="font-normal text-[#526052]">
                                          /{pkg.unit}
                                        </span>
                                      </span>
                                      {isSelected && (
                                        <Check className="h-4 w-4 text-[#27833B]" />
                                      )}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2. Quantity & Date Row */}
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Custom Quantity Stepper + Presets */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="calc-qty"
                        className="text-xs font-bold uppercase tracking-wider text-[#173D25]"
                      >
                        2. Jumlah ({selectedPackage.unit})
                      </label>
                      <span className="text-[11px] font-medium text-[#526052]">
                        Min. {selectedPackage.minOrder} {selectedPackage.unit}
                      </span>
                    </div>

                    <div
                      className={`flex items-center rounded-2xl border p-1.5 transition ${
                        errors.quantity
                          ? 'border-[#D9342B] bg-[#FFF9F1]'
                          : 'border-[#173D25]/15 bg-[#FFF9F1] focus-within:border-[#27833B] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#27833B]/15'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(quantity - 1)}
                        aria-label="Kurangi jumlah"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#173D25] shadow-xs ring-1 ring-[#173D25]/10 transition hover:bg-[#EDF5EA] active:scale-95 cursor-pointer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <input
                        id="calc-qty"
                        type="number"
                        min={1}
                        value={quantity || ''}
                        onChange={(e) =>
                          handleQuantityChange(parseInt(e.target.value, 10))
                        }
                        className="w-full bg-transparent text-center text-base font-bold text-[#173D25] focus:outline-none"
                      />

                      <button
                        type="button"
                        onClick={() => handleQuantityChange(quantity + 1)}
                        aria-label="Tambah jumlah"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#173D25] shadow-xs ring-1 ring-[#173D25]/10 transition hover:bg-[#EDF5EA] active:scale-95 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Quick quantity preset pills */}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {quantityPresets.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleQuantityChange(preset)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                            quantity === preset
                              ? 'bg-[#27833B] text-white'
                              : 'bg-[#EDF5EA] text-[#173D25] hover:bg-[#D5E4CE]'
                          }`}
                        >
                          {preset} {selectedPackage.unit}
                        </button>
                      ))}
                    </div>

                    {errors.quantity && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#D9342B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.quantity}</span>
                      </p>
                    )}
                  </div>

                  {/* Custom Date Picker Popover */}
                  <div ref={calendarRef} className="relative">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#173D25]">
                      <CalendarIcon className="h-3.5 w-3.5 text-[#27833B]" />
                      <span>3. Tanggal Acara</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        setCalendarOpen((prev) => !prev);
                        setPkgDropdownOpen(false);
                      }}
                      aria-expanded={calendarOpen}
                      className={`flex h-[54px] w-full items-center justify-between gap-2 rounded-2xl border px-3.5 text-left text-sm transition cursor-pointer ${
                        errors.date
                          ? 'border-[#D9342B] bg-[#FFF9F1]'
                          : calendarOpen
                            ? 'border-[#27833B] bg-white ring-4 ring-[#27833B]/15'
                            : 'border-[#173D25]/15 bg-[#FFF9F1] hover:border-[#27833B]/60'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <CalendarIcon className="h-4 w-4 shrink-0 text-[#27833B]" />
                        <span
                          className={
                            eventDate
                              ? 'font-semibold text-[#173D25]'
                              : 'text-[#526052]'
                          }
                        >
                          {eventDate
                            ? formatIndonesianDate(eventDate)
                            : 'Pilih Tanggal Acara'}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#526052] transition-transform duration-200 ${
                          calendarOpen ? 'rotate-180 text-[#27833B]' : ''
                        }`}
                      />
                    </button>

                    {calendarOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-2 w-full rounded-2xl border border-[#173D25]/15 bg-white p-3.5 shadow-xl shadow-[#173D25]/15 sm:left-auto sm:right-0 sm:w-80 sm:p-4">
                        {/* Calendar Header */}
                        <div className="flex items-center justify-between pb-3">
                          <button
                            type="button"
                            onClick={goPrevMonth}
                            aria-label="Bulan sebelumnya"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#173D25]/10 text-[#173D25] transition hover:bg-[#EDF5EA] cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <span className="font-serif text-sm font-bold text-[#173D25]">
                            {MONTH_NAMES_ID[viewMonth]} {viewYear}
                          </span>
                          <button
                            type="button"
                            onClick={goNextMonth}
                            aria-label="Bulan berikutnya"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#173D25]/10 text-[#173D25] transition hover:bg-[#EDF5EA] cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Weekday Headers */}
                        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#526052]">
                          {DAY_NAMES_ID.map((d) => (
                            <div key={d} className="py-1">
                              {d}
                            </div>
                          ))}
                        </div>

                        {/* Days Grid */}
                        <div className="mt-1 grid grid-cols-7 gap-1">
                          {calendarDays.map((cell, idx) => {
                            if (!cell.day || !cell.dateStr) {
                              return <div key={`empty-${idx}`} />;
                            }
                            const isPast = cell.dateStr < todayStr;
                            const isSelected = cell.dateStr === eventDate;
                            const isToday = cell.dateStr === todayStr;

                            return (
                              <button
                                key={cell.dateStr}
                                type="button"
                                disabled={isPast}
                                onClick={() => {
                                  setEventDate(cell.dateStr!);
                                  setErrors((prev) => ({
                                    ...prev,
                                    date: undefined,
                                  }));
                                  setSubmittedSuccess(false);
                                  setCalendarOpen(false);
                                }}
                                className={`flex h-9 w-full items-center justify-center rounded-xl text-xs font-semibold transition ${
                                  isPast
                                    ? 'cursor-not-allowed text-[#526052]/35'
                                    : isSelected
                                      ? 'bg-[#27833B] text-white shadow-sm cursor-pointer'
                                      : isToday
                                        ? 'border border-[#27833B] text-[#27833B] hover:bg-[#EDF5EA] cursor-pointer'
                                        : 'text-[#202820] hover:bg-[#EDF5EA] cursor-pointer'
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
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#D9342B]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. Custom Notes Field + Quick-Add Chips */}
                <div>
                  <label
                    htmlFor="calc-notes"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#173D25]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#27833B]" />
                    <span>
                      4. Catatan Tambahan{' '}
                      <span className="font-normal normal-case text-[#526052]">
                        (Opsional)
                      </span>
                    </span>
                  </label>

                  <textarea
                    id="calc-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: tanpa cabai, jam pengantaran pukul 10.00 WIB, atau permintaan khusus..."
                    className="w-full resize-none rounded-2xl border border-[#173D25]/15 bg-[#FFF9F1] px-4 py-3 text-sm text-[#202820] placeholder:text-[#526052]/70 transition focus:border-[#27833B] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#27833B]/15"
                  />

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_NOTE_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleAddQuickNote(chip)}
                        className="rounded-full border border-[#173D25]/15 bg-[#FFF9F1] px-3 py-1 text-[11px] font-medium text-[#526052] transition hover:border-[#27833B] hover:bg-[#EDF5EA] hover:text-[#173D25] cursor-pointer"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </form>

            {/* Right: Live Order Summary Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#173D25]/10 bg-white p-5 shadow-sm sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-[#173D25]/10 pb-4">
                  <h3 className="font-serif text-xl font-bold text-[#173D25]">
                    Ringkasan Pesanan
                  </h3>
                  <span className="rounded-full bg-[#EDF5EA] px-3 py-1 text-xs font-semibold text-[#27833B]">
                    Live Estimasi
                  </span>
                </div>

                {/* Selected package preview banner */}
                <div className="mt-4 flex items-center gap-3.5 rounded-2xl bg-[#FFF9F1] p-3 ring-1 ring-[#173D25]/10">
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#27833B]">
                      {selectedCategoryLabel}
                    </span>
                    <p className="truncate font-serif text-base font-bold text-[#173D25]">
                      {selectedPackage.name}
                    </p>
                    <p className="truncate text-xs text-[#526052]">
                      {selectedPackage.shortDesc}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-3 border-b border-[#173D25]/10 pb-5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#526052]">Harga Satuan</dt>
                    <dd className="font-semibold text-[#202820]">
                      {formatRupiah(selectedPackage.price)} / {selectedPackage.unit}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#526052]">Jumlah Pesanan</dt>
                    <dd className="font-semibold text-[#202820]">
                      {quantity} {selectedPackage.unit}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#526052]">Tanggal Acara</dt>
                    <dd
                      className={`font-semibold ${
                        eventDate ? 'text-[#173D25]' : 'text-[#526052]'
                      }`}
                    >
                      {eventDate
                        ? formatIndonesianDate(eventDate)
                        : 'Belum dipilih'}
                    </dd>
                  </div>
                  {notes.trim() && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="shrink-0 text-[#526052]">Catatan</dt>
                      <dd className="text-right text-xs text-[#202820]">
                        {notes.trim()}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Total Estimate Highlight */}
                <div className="mt-5 flex items-baseline justify-between gap-3 rounded-2xl bg-[#EDF5EA] px-4 py-3.5">
                  <span className="text-sm font-bold text-[#173D25]">
                    Total Estimasi
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#173D25] sm:text-3xl">
                    {formatRupiah(totalEstimate)}
                  </span>
                </div>

                {submittedSuccess && (
                  <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#EDF5EA] px-3 py-2 text-xs font-medium text-[#173D25]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#27833B]" />
                    <span>Membuka WhatsApp dengan detail pesanan Anda...</span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={validateAndSend}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#27833B] px-6 py-4 text-sm font-semibold text-white shadow-md shadow-[#27833B]/20 transition hover:bg-[#173D25] active:scale-[0.99] cursor-pointer sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Kirim ke WhatsApp →</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Custom Validation Modal */}
      <dialog
        ref={alertDialogRef}
        onClose={() => setCustomAlert(null)}
        onClick={(e) => {
          if (e.target === alertDialogRef.current) setCustomAlert(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-[#173D25]/15 bg-[#FFF9F1] p-0 text-[#202820] shadow-2xl"
      >
        {customAlert && (
          <div>
            <div className="h-1.5 w-full bg-[#D9342B]" />
            <div className="relative p-6 text-center sm:p-8">
              <button
                type="button"
                onClick={() => setCustomAlert(null)}
                aria-label="Tutup peringatan"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#173D25]/10 bg-white text-[#526052] transition hover:bg-[#EDF5EA] hover:text-[#173D25] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#D9342B]/20">
                <AlertCircle className="h-6 w-6 text-[#D9342B]" />
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold text-[#173D25]">
                {customAlert.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#526052]">
                {customAlert.message}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCustomAlert(null)}
                  className="rounded-full border border-[#173D25]/15 bg-white px-4 py-3 text-sm font-semibold text-[#173D25] transition hover:bg-[#EDF5EA] cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = customAlert.focusTarget;
                    setCustomAlert(null);
                    if (target === 'date') {
                      setCalendarOpen(true);
                    } else {
                      document.getElementById('calc-qty')?.focus();
                    }
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#27833B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173D25] cursor-pointer"
                >
                  <span>
                    {customAlert.focusTarget === 'date'
                      ? 'Pilih Tanggal'
                      : 'Perbaiki Jumlah'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
