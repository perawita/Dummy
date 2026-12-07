import { ExternalLink, Instagram } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-[#F8F5EF] py-16 sm:py-20 text-[#080808]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 text-left">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl">
              Tentang Platinum World Wedding
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#47433D]">
              Berbasis di Kota Pekanbaru, {BUSINESS_INFO.name} hadir membantu pasangan
              dan keluarga mempersiapkan hari istimewa secara lebih tenang, terstruktur,
              dan berkesan.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#47433D]">
              Mulai dari koordinasi Wedding Organizer, penataan dekorasi pernikahan dan
              berbagai acara, tata rias pengantin oleh{" "}
              <strong className="text-[#080808]">@putriadhika</strong>, hingga kurasi
              hantaran oleh <strong className="text-[#080808]">@platinum.hantaran</strong>,
              seluruh kebutuhan dapat dikonsultasikan dalam satu alur yang jelas.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {Object.values(BUSINESS_INFO.instagrams).map((ig) => (
                <a
                  key={ig.handle}
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCD4C6] bg-white px-3.5 py-2 text-xs font-semibold text-[#080808] transition-colors hover:border-[#D4AF37]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#9C7A1F]" />
                  <span>{ig.handle}</span>
                  <ExternalLink className="h-3 w-3 text-[#7A7469]" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
              {BUSINESS_INFO.aboutPillars.map((item, idx) => (
                <li
                  key={item.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="text-xs font-bold tracking-wider text-[#9C7A1F] sm:col-span-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#080808] sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#47433D] sm:col-span-7">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
