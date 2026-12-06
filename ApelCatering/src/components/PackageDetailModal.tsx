import { useEffect, useRef } from 'react';
import { Calculator, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl, formatRupiah } from '../data/business';
import { CateringPackage, PACKAGE_CATEGORIES } from '../data/packages';

interface PackageDetailModalProps {
  pkg: CateringPackage | null;
  onClose: () => void;
  onOrderInCalculator: (pkg: CateringPackage) => void;
}

export function PackageDetailModal({
  pkg,
  onClose,
  onOrderInCalculator,
}: PackageDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (pkg) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [pkg]);

  const categoryLabel = pkg
    ? PACKAGE_CATEGORIES.find((c) => c.id === pkg.category)?.label
    : '';

  const directWaUrl = pkg
    ? buildWhatsAppUrl(
        `Halo ${BUSINESS_INFO.name}, saya tertarik dengan *${pkg.name}* (${formatRupiah(
          pkg.price
        )}/${pkg.unit}, min. ${pkg.minOrder} ${pkg.unit}). Mohon informasi ketersediaannya.`
      )
    : '#';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl bg-white p-0 text-[#202820] shadow-2xl border border-[#E5DEC9] overflow-hidden"
      aria-labelledby="pkg-modal-title"
    >
      {pkg && (
        <div className="flex flex-col max-h-[90vh]">
          <div className="relative h-56 sm:h-64 w-full bg-[#EDF5EA] shrink-0">
            <img
              src={pkg.image}
              alt={pkg.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-[#173D25] shadow-md hover:bg-white transition-colors cursor-pointer"
              aria-label="Tutup detail paket"
            >
              <X className="w-5 h-5" />
            </button>
            {categoryLabel && (
              <span className="absolute bottom-4 left-4 rounded-full bg-[#173D25]/90 px-3.5 py-1 text-xs font-semibold text-white">
                {categoryLabel}
              </span>
            )}
          </div>

          <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3
                  id="pkg-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#173D25]"
                >
                  {pkg.name}
                </h3>
                <p className="text-sm text-[#526052] mt-1">
                  Minimum pemesanan: <strong className="text-[#173D25]">{pkg.minOrder} {pkg.unit}</strong>
                </p>
              </div>
              <div className="sm:text-right">
                <span className="text-2xl font-bold text-[#27833B]">
                  {formatRupiah(pkg.price)}
                </span>
                <span className="text-sm text-[#526052]"> / {pkg.unit}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#173D25] mb-3">
                Isi Menu Paket
              </h4>
              <ul className="space-y-2.5">
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#202820]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#27833B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {pkg.notes && (
              <div className="rounded-2xl bg-[#EDF5EA] border border-[#D5E4CE] px-4 py-3 text-sm text-[#173D25]">
                {pkg.notes}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onOrderInCalculator(pkg);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#27833B] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#173D25] transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Hitung di Kalkulator</span>
              </button>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#27833B] bg-white px-5 py-3 text-sm font-semibold text-[#173D25] hover:bg-[#EDF5EA] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#27833B]" aria-hidden="true" />
                <span>Tanya via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
