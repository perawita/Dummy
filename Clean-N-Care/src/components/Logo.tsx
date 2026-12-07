import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light' }) => {
  const mainText = variant === 'light' ? 'text-white' : 'text-[#071421]';
  const subText = variant === 'light' ? 'text-white/70' : 'text-[#64748B]';

  return (
    <a href="#beranda" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102438] ring-1 ring-[#159BFF]/35 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Siluet bodi mobil aerodinamis */}
          <path
            d="M5 20.5C6.5 16.5 10.5 13.5 16.5 13C21.5 12.6 25.5 14.5 28.5 17.5L31.5 19.5C32.2 20 32.5 21 31.8 21.8H27.5C27 20.2 25.6 19.2 24 19.2C22.4 19.2 21 20.2 20.5 21.8H13.5C13 20.2 11.6 19.2 10 19.2C8.4 19.2 7 20.2 6.5 21.8H4.5C4 21.5 4.4 20.9 5 20.5Z"
            fill="#FFFFFF"
          />
          {/* Aksen kilau biru elektrik */}
          <path
            d="M8.5 14.5C13 10.5 21 9.5 27.5 12.5"
            stroke="#159BFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="10" cy="22" r="2" fill="#0789F5" />
          <circle cx="24" cy="22" r="2" fill="#0789F5" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-tight ${mainText}`}>
          Clean <span className="text-[#159BFF]">N</span> Care
        </span>
        <span className={`block text-[9px] font-bold uppercase tracking-[0.18em] ${subText}`}>
          Auto Detailing &amp; Car Salon
        </span>
      </span>
    </a>
  );
};
