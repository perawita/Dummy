import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { FACILITIES, FacilityItem } from "../data/facilities";
import { CLINIC_INFO } from "../data/clinic";

export function FacilitiesSection() {
  const [activeItem, setActiveItem] = useState<FacilityItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem) {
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
  }, [activeItem]);

  const handleClose = () => setActiveItem(null);

  return (
    <section id="fasilitas" className="bg-[#FAF8F5] py-16 sm:py-20 border-b border-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
            Fasilitas &amp; Standar Klinik
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4F4D47]">
            Gambaran standar ruang perawatan, kebersihan instrumen, dan area tunggu
            pasien di New Life Dental Clinic Surakarta.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {FACILITIES.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-t-2 border-[#B5892E] pt-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-[#9A7222]">{item.category}</span>
                  <span className="text-[#8E8779]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-[#121417]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F4D47]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121417] hover:text-[#9A7222] cursor-pointer"
                >
                  <span>Lihat Rincian</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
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
        className="m-auto w-[92vw] max-w-lg overflow-hidden rounded-xl border border-[#E6E0D4] bg-white p-0 text-[#121417] shadow-2xl backdrop:bg-[#121417]/70 backdrop:backdrop-blur-xs"
        aria-labelledby="facility-modal-title"
      >
        {activeItem && (
          <div className="text-left">
            <div className="relative border-b border-[#E6E0D4] bg-[#FAF8F5] px-6 py-5 sm:px-7">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail fasilitas"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D4] bg-white text-[#5E5B54] transition-colors hover:bg-[#F7F1E3] hover:text-[#121417] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#9A7222]">
                {activeItem.category}
              </p>
              <h3
                id="facility-modal-title"
                className="mt-1 pr-10 text-xl font-bold leading-snug text-[#121417]"
              >
                {activeItem.title}
              </h3>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-sm leading-relaxed text-[#4F4D47]">
                {activeItem.description}
              </p>

              <ol className="mt-5 divide-y divide-[#E6E0D4] border-y border-[#E6E0D4]">
                {activeItem.detailPoints.map((pt, idx) => (
                  <li key={pt} className="flex items-baseline gap-3.5 py-3 text-sm">
                    <span className="text-xs font-bold text-[#9A7222] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed text-[#121417]">{pt}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D4] bg-[#FAF8F5] px-6 py-4 sm:px-7">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Halo New Life Dental Clinic, saya ingin menanyakan informasi kunjungan & fasilitas ${activeItem.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9A7222] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#825f1b]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Tanya Admin Klinik</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-[#E6E0D4] bg-white px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#F7F1E3] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
