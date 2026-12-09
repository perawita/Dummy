import { ExternalLink } from "lucide-react";
import { TRAVEL_BUSINESS } from "../data/travel";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-12 sm:py-16 border-b border-[#DCE5EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              {TRAVEL_BUSINESS.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3E5266]">
              Biro perjalanan di Jl. Martadinata No. 18, Manado yang membantu urusan
              tiket, visa, bus pariwisata, dan paket tour dalam satu layanan cepat.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={TRAVEL_BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-4 py-2 text-xs font-semibold text-[#0F2942] transition-colors hover:border-[#1E6FB8]"
              >
                <span>Facebook Resmi</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#1E6FB8]" />
              </a>

              <a
                href={TRAVEL_BUSINESS.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] px-4 py-2 text-xs font-semibold text-[#0F2942] transition-colors hover:border-[#1E6FB8]"
              >
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#1E6FB8]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {TRAVEL_BUSINESS.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#DCE5EE] bg-[#F4F7FA]/65 p-4 text-left"
              >
                <span className="text-xs font-bold text-[#E59500]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-sm font-bold text-[#0F2942]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#3E5266]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
