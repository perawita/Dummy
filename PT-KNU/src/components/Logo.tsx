import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light' }) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#102438]';
  const subColor = variant === 'light' ? 'text-[#F28C28]' : 'text-[#667085]';

  return (
    <a href="#beranda" className="inline-flex items-center gap-3 group focus:outline-none">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0B1929] ring-1 ring-[#F28C28]/40 transition-transform duration-200 group-hover:scale-105">
        <img
          src="/images/tbt-logo.webp"
          alt="Logo Tukang Bangunan Tangerang (TBT)"
          width={44}
          height={44}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-extrabold tracking-tight sm:text-base ${titleColor}`}>
          Tukang Bangunan Tangerang
        </span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.14em] ${subColor}`}>
          TBT &middot; PT. Kamula Nusa Unggul
        </span>
      </span>
    </a>
  );
};
