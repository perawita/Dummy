import React from 'react';
import { FileDown, Check, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export const AboutSection: React.FC = () => {
  const handlePrintProfile = () => {
    window.print();
  };

  return (
    <section id="tentang" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile, Legalities, Download PDF */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#102438] sm:text-4xl">
              Tentang TBT &amp; PT. Kamula Nusa Unggul
            </h2>

            <p className="mt-4 text-base leading-[1.6] text-[#202832]">
              {COMPANY_INFO.about.history}
            </p>
            <p className="mt-3 text-sm leading-[1.6] text-[#667085] sm:text-base">
              {COMPANY_INFO.about.description}
            </p>

            {/* Legalities & Office Info */}
            <div className="mt-6 rounded-lg border border-[#102438]/12 bg-[#F4F6F8] p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#102438]">
                <Shield className="h-4 w-4 text-[#F28C28]" />
                <span>Identitas &amp; Legalitas Resmi</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#202832] sm:text-sm">
                {COMPANY_INFO.about.legalities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handlePrintProfile}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#102438]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#102438] transition hover:border-[#102438] hover:bg-[#F4F6F8] cursor-pointer"
              >
                <FileDown className="h-4 w-4 text-[#F28C28]" />
                <span>Unduh / Cetak Company Profile (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right: Vision, Mission & 5-Step Project Workflow */}
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-lg border border-[#102438]/12 bg-[#F4F6F8] p-6">
              <h3 className="text-base font-extrabold text-[#102438]">Visi</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#202832]">
                {COMPANY_INFO.about.vision}
              </p>
            </div>

            <div className="rounded-lg border border-[#102438]/12 bg-white p-6">
              <h3 className="text-base font-extrabold text-[#102438]">
                Alur Kerja Proyek (5 Tahap Terstruktur)
              </h3>
              <div className="mt-4 space-y-3">
                {COMPANY_INFO.about.workflow.map((w) => (
                  <div
                    key={w.step}
                    className="flex items-start gap-3 border-b border-[#102438]/8 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#F28C28]">
                      {w.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[#102438]">
                        {w.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#667085]">
                        {w.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
