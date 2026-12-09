import { MessageCircle } from "lucide-react";
import { TRAVEL_BUSINESS, VISA_STEPS } from "../data/travel";

export function VisaSection() {
  const visaWaUrl = `https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    "Halo Star Express Tours & Travel, saya ingin berkonsultasi mengenai pengurusan visa perjalanan. Mohon info persyaratannya."
  )}`;

  return (
    <section id="visa" className="bg-[#0F2942] py-14 sm:py-18 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#081726]">
              <img
                src="/images/hero-visa.jpg"
                alt="Pengurusan Visa & Dokumen Perjalanan"
                className="h-64 sm:h-72 w-full object-cover opacity-85"
                loading="lazy"
                width={640}
                height={420}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081726] via-[#081726]/45 to-transparent"
              />
              <div className="relative -mt-20 p-6 text-left">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B942]">
                  Dokumen Perjalanan
                </span>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                  Alur Pengurusan Visa
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD8E6]">
                  4 langkah praktis pendampingan visa luar negeri hingga siap berangkat.
                </p>
                <a
                  href={visaWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#E59500] px-4 py-2.5 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#f2a81d]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Konsultasi Visa</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {VISA_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#E59500]/15 text-xs font-bold text-[#F5B942]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD8E6]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
