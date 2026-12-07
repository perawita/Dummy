import React from 'react';
import { Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0D4C6B] sm:text-4xl">
              Tentang Kami
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#1E293B]">
              {BUSINESS_INFO.about.profile}
            </p>
            <p className="mt-3 text-sm leading-[1.6] text-[#5B6B79] sm:text-base">
              {BUSINESS_INFO.about.commitment}
            </p>
          </div>

          <div className="rounded-lg border border-[#0D4C6B]/12 bg-[#F0F7FA] p-6 sm:p-7 lg:col-span-6">
            <h3 className="text-base font-extrabold text-[#0D4C6B]">
              Komitmen Pelayanan Kami
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#1E293B]">
              {BUSINESS_INFO.about.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#0D4C6B]/10 pt-4 text-xs text-[#5B6B79]">
              Informasi sejarah usaha, visi-misi, dan wilayah operasional resmi akan disesuaikan setelah konfirmasi dari pemilik bisnis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
