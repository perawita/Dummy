import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Calendar,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl, formatRupiah } from '../data/business';
import { CATERING_PACKAGES, CateringPackage } from '../data/packages';

interface OrderCalculatorProps {
  selectedPackage: CateringPackage;
  onChangePackage: (pkg: CateringPackage) => void;
}

export function OrderCalculator({
  selectedPackage,
  onChangePackage,
}: OrderCalculatorProps) {
  const [quantity, setQuantity] = useState<number>(50);
  const [eventDate, setEventDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [dateError, setDateError] = useState<string>('');

  // Ensure quantity respects minimum order when user switches package from catalog
  useEffect(() => {
    setQuantity((prev) => Math.max(prev, selectedPackage.minOrder));
  }, [selectedPackage]);

  const todayStr = new Date().toISOString().split('T')[0];
  const isBelowMin = quantity < selectedPackage.minOrder;
  const totalEstimate = selectedPackage.price * Math.max(0, quantity);

  const formattedDate = eventDate
    ? new Date(`${eventDate}T00:00:00`).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  const handleSubmitWhatsApp = () => {
    if (!eventDate) {
      setDateError('Mohon pilih tanggal acara terlebih dahulu.');
      return;
    }
    if (isBelowMin) {
      return;
    }
    setDateError('');

    const messageLines = [
      `Halo ${BUSINESS_INFO.name}, saya ingin memesan:`,
      `- Paket: ${selectedPackage.name}`,
      `- Jumlah: ${quantity} ${selectedPackage.unit}`,
      `- Tanggal Acara: ${formattedDate}`,
      `- Estimasi Total: ${formatRupiah(totalEstimate)}`,
      `- Catatan: ${notes.trim() ? notes.trim() : 'Tidak ada'}`,
    ];

    const url = buildWhatsAppUrl(messageLines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kalkulator" className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] bg-[#EDF5EA] border border-[#D5E4CE] p-6 sm:p-10 lg:p-12 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D5E4CE] px-3.5 py-1 text-xs sm:text-sm font-medium text-[#173D25]">
                <Calculator className="w-3.5 h-3.5 text-[#27833B]" aria-hidden="true" />
                <span>Pesan Sekarang</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#173D25] tracking-tight">
                Kalkulator Pesanan
              </h2>

              <p className="text-sm sm:text-base text-[#526052] leading-relaxed">
                Isi form berikut untuk mendapatkan ringkasan estimasi pesanan dan langsung kirim ke
                WhatsApp kami.
              </p>

              {/* Subtle decorative arrow pointing right on desktop */}
              <div className="hidden lg:block pt-2 text-[#27833B]/60" aria-hidden="true">
                <svg width="88" height="32" viewBox="0 0 88 32" fill="none">
                  <path
                    d="M4 22C24 8 54 6 80 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M73 10L82 19L71 23"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Middle Form */}
            <div className="lg:col-span-4 space-y-4">
              {/* 1. Jenis Paket */}
              <div>
                <label
                  htmlFor="calc-package"
                  className="block text-sm font-semibold text-[#173D25] mb-1.5"
                >
                  Jenis Paket
                </label>
                <select
                  id="calc-package"
                  value={selectedPackage.id}
                  onChange={(e) => {
                    const found = CATERING_PACKAGES.find((p) => p.id === e.target.value);
                    if (found) onChangePackage(found);
                  }}
                  className="w-full rounded-xl bg-white border border-[#D5E4CE] px-4 py-2.5 text-sm font-medium text-[#173D25] shadow-2xs focus:border-[#27833B] focus:outline-none focus:ring-2 focus:ring-[#27833B]/20"
                >
                  {CATERING_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({formatRupiah(pkg.price)}/{pkg.unit})
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Jumlah Porsi / Box */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="calc-quantity"
                    className="block text-sm font-semibold text-[#173D25]"
                  >
                    Jumlah Porsi / {selectedPackage.unit}
                  </label>
                  <span className="text-xs text-[#526052]">
                    Min. {selectedPackage.minOrder} {selectedPackage.unit}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.max(selectedPackage.minOrder, q - 5))
                    }
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#D5E4CE] text-[#173D25] hover:bg-[#D5E4CE]/40 transition-colors cursor-pointer"
                    aria-label="Kurangi jumlah"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <input
                    id="calc-quantity"
                    type="number"
                    min={selectedPackage.minOrder}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) ? 0 : Math.max(0, val));
                    }}
                    className="w-full text-center rounded-xl bg-white border border-[#D5E4CE] px-3 py-2.5 text-sm font-bold text-[#173D25] focus:border-[#27833B] focus:outline-none focus:ring-2 focus:ring-[#27833B]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 5)}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#D5E4CE] text-[#173D25] hover:bg-[#D5E4CE]/40 transition-colors cursor-pointer"
                    aria-label="Tambah jumlah"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {isBelowMin && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#D9342B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Minimal pemesanan untuk paket ini adalah {selectedPackage.minOrder}{' '}
                      {selectedPackage.unit}.
                    </span>
                  </p>
                )}
              </div>

              {/* 3. Tanggal Acara */}
              <div>
                <label
                  htmlFor="calc-date"
                  className="block text-sm font-semibold text-[#173D25] mb-1.5"
                >
                  Tanggal Acara
                </label>
                <div className="relative">
                  <input
                    id="calc-date"
                    type="date"
                    min={todayStr}
                    value={eventDate}
                    onChange={(e) => {
                      setEventDate(e.target.value);
                      if (e.target.value) setDateError('');
                    }}
                    className="w-full rounded-xl bg-white border border-[#D5E4CE] px-4 py-2.5 text-sm font-medium text-[#173D25] focus:border-[#27833B] focus:outline-none focus:ring-2 focus:ring-[#27833B]/20"
                  />
                  <Calendar
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#526052] hidden"
                    aria-hidden="true"
                  />
                </div>
                {dateError && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#D9342B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{dateError}</span>
                  </p>
                )}
              </div>

              {/* 4. Catatan Tambahan */}
              <div>
                <label
                  htmlFor="calc-notes"
                  className="block text-sm font-semibold text-[#173D25] mb-1.5"
                >
                  Catatan Tambahan <span className="font-normal text-[#526052]">(Opsional)</span>
                </label>
                <input
                  id="calc-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: tanpa cabai, tambahan sambal..."
                  className="w-full rounded-xl bg-white border border-[#D5E4CE] px-4 py-2.5 text-sm text-[#173D25] placeholder:text-[#526052]/70 focus:border-[#27833B] focus:outline-none focus:ring-2 focus:ring-[#27833B]/20"
                />
              </div>
            </div>

            {/* Right Live Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white border border-[#D5E4CE] p-6 shadow-md space-y-5">
                <h3 className="font-serif text-xl font-bold text-[#173D25]">
                  Ringkasan Pesanan
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#173D25]">{selectedPackage.name}</p>
                      <p className="text-xs text-[#526052]">
                        {quantity} {selectedPackage.unit} &times;{' '}
                        {formatRupiah(selectedPackage.price)}
                      </p>
                    </div>
                    <span className="font-semibold text-[#173D25]">
                      {formatRupiah(totalEstimate)}
                    </span>
                  </div>

                  {formattedDate && (
                    <div className="flex items-center justify-between gap-2 text-xs text-[#526052]">
                      <span>Tanggal Acara</span>
                      <span className="font-medium text-[#173D25]">{formattedDate}</span>
                    </div>
                  )}

                  {notes.trim() && (
                    <div className="text-xs text-[#526052] bg-[#FFF9F1] rounded-xl p-2.5 border border-[#ECE4D3]">
                      <span className="font-semibold text-[#173D25]">Catatan:</span> {notes}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#ECE4D3] flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-[#526052]">Total Estimasi</span>
                  <span className="text-2xl font-bold text-[#173D25]">
                    {formatRupiah(totalEstimate)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSubmitWhatsApp}
                  disabled={isBelowMin}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#27833B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#173D25] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim ke WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="text-[11px] text-center text-[#526052]">
                  * Estimasi harga belum termasuk ongkos kirim di luar area Mataram.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
