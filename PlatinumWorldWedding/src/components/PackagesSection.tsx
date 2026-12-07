import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { WEDDING_PACKAGES, WeddingPackage } from "../data/packages";
import { BUSINESS_INFO } from "../data/business";

interface PackagesSectionProps {
  onSelectPackage?: (packageName: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const [selectedPkg, setSelectedPkg] = useState<WeddingPackage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedPkg) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedPkg]);

  const handleClose = () => setSelectedPkg(null);

  const handleConsultPackage = (packageName: string) => {
    setSelectedPkg(null);
    if (onSelectPackage) {
      onSelectPackage(packageName);
    }
    const target = document.getElementById("konsultasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="paket"
      className="bg-[#080808] py-16 sm:py-20 text-white border-t border-[#242424]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pilihan Paket Wedding
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C9C3B8]">
            Berikut contoh struktur kategori paket awal untuk memudahkan perbandingan
            layanan. Nama, cakupan fasilitas, serta harga resmi akan disesuaikan
            setelah konfirmasi dari tim Platinum World Wedding.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WEDDING_PACKAGES.map((pkg, idx) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded-xl border border-[#242424] bg-[#111111] p-6 transition-colors hover:border-[#D4AF37]/55"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#D4AF37]">{pkg.tierLabel}</span>
                  <span className="text-[#787267]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-white">
                  {pkg.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#C9C3B8]">
                  {pkg.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#242424] pt-4 text-xs text-[#E2DDD3]">
                  {pkg.facilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#242424] pt-4">
                <p className="text-xs text-[#9E978B]">{pkg.priceNote}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPkg(pkg)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8D5A3] hover:text-white cursor-pointer"
                  >
                    <span>Detail Paket</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleConsultPackage(pkg.name)}
                    className="rounded-lg bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#080808] transition-colors hover:bg-[#E8D5A3] cursor-pointer"
                  >
                    Konsultasi
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        className="m-auto w-[92vw] max-w-lg overflow-hidden rounded-xl border border-[#242424] bg-[#121212] p-0 text-white shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-xs"
        aria-labelledby="pkg-modal-title"
      >
        {selectedPkg && (
          <div className="text-left">
            <div className="relative border-b border-[#242424] bg-[#080808] px-6 py-5 sm:px-7">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail paket"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#242424] bg-[#141414] text-[#C9C3B8] transition-colors hover:border-[#D4AF37]/50 hover:text-white focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#D4AF37]">
                {selectedPkg.tierLabel}
              </p>
              <h3
                id="pkg-modal-title"
                className="font-display mt-1 pr-10 text-2xl font-bold text-white"
              >
                {selectedPkg.name}
              </h3>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <p className="text-sm leading-relaxed text-[#C9C3B8]">
                {selectedPkg.description}
              </p>

              <div className="border-t border-[#242424] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D5A3]">
                  Cakupan Dekorasi
                </p>
                <p className="mt-1 text-sm text-[#E2DDD3]">{selectedPkg.decorScope}</p>
              </div>

              <div className="border-t border-[#242424] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D5A3]">
                  Fasilitas &amp; Layanan
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedPkg.facilities.map((fac) => (
                    <li key={fac} className="flex items-start gap-2 text-sm text-white">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="border-l-2 border-[#D4AF37] pl-3 text-xs text-[#C9C3B8]">
                {selectedPkg.priceNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] bg-[#080808] px-6 py-4 sm:px-7">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Halo Platinum World Wedding, saya ingin berkonsultasi mengenai paket ${selectedPkg.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#080808] transition-colors hover:bg-[#E8D5A3]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Tanya Harga via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => handleConsultPackage(selectedPkg.name)}
                className="rounded-lg border border-[#242424] bg-[#141414] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/50 cursor-pointer"
              >
                Isi Form Konsultasi
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
