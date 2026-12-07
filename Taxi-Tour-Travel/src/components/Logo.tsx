import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light' }) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0D4C6B]';
  const subColor = variant === 'light' ? 'text-[#F59E0B]' : 'text-[#0EA5E9]';

  return (
    <a href="#beranda" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#11698E] ring-1 ring-[#0EA5E9]/40 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M6 21C7.5 17 11 14 16.5 13.5C21 13.1 25 14.5 27.5 17.5L30.5 19.5C31.2 20 31.3 21 30.6 21.8H26.5C26 20.3 24.7 19.3 23.2 19.3C21.7 19.3 20.4 20.3 19.9 21.8H13.6C13.1 20.3 11.8 19.3 10.3 19.3C8.8 19.3 7.5 20.3 7 21.8H5.5C5 21.5 5.4 21.1 6 21Z"
            fill="#FFFFFF"
          />
          <path
            d="M10 11.5C15 8.5 22 8.5 27 12"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="10.3" cy="22" r="2" fill="#0EA5E9" />
          <circle cx="23.2" cy="22" r="2" fill="#0EA5E9" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-extrabold tracking-tight sm:text-base ${titleColor}`}>
          TAXI TOUR TRAVEL
        </span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.16em] ${subColor}`}>
          By Pajri
        </span>
      </span>
    </a>
  );
};
