import { ArrowRight } from "lucide-react";
import { WEDDING_SERVICES } from "../data/services";

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleConsultService = (serviceName: string) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const target = document.getElementById("konsultasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="layanan"
      className="bg-white py-16 sm:py-20 text-[#080808] border-t border-[#E2DACB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-left">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl">
              Layanan Kami
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#47433D]">
              Lima kategori layanan utama untuk mendampingi persiapan pernikahan maupun
              acara spesial Anda di Pekanbaru.
            </p>
          </div>

          <a
            href="#konsultasi"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#9C7A1F] hover:text-[#080808]"
          >
            <span>Konsultasi Kebutuhan Acara</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
          {WEDDING_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="grid gap-6 py-7 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-4 text-left">
                <span className="text-xs font-bold tracking-wider text-[#9C7A1F]">
                  {String(index + 1).padStart(2, "0")} • {service.subtitle}
                </span>
                <h3 className="font-display mt-1.5 text-2xl font-bold text-[#080808]">
                  {service.title}
                </h3>
              </div>

              <div className="lg:col-span-5 text-left">
                <p className="text-sm leading-relaxed text-[#47433D]">
                  {service.description}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#242424]">
                  {service.scopePoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {service.note && (
                  <p className="mt-3 border-l-2 border-[#D4AF37] pl-3 text-xs text-[#6B655B]">
                    {service.note}
                  </p>
                )}
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => handleConsultService(service.title)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCD4C6] bg-[#F8F5EF] px-4 py-2.5 text-xs font-semibold text-[#080808] transition-colors hover:border-[#D4AF37] hover:bg-[#EFE7D6] cursor-pointer"
                >
                  <span>Konsultasi Layanan</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9C7A1F]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
