import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#173D25]';

  return (
    <a href="#beranda" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FFF2DF] shadow-sm ring-1 ring-[#173D25]/15 transition-transform duration-200 group-hover:scale-105">
        <img
          src="/images/apel-logo.webp"
          alt="Logo Apel Catering"
          width={44}
          height={44}
          className="h-full w-full object-cover"
        />
      </span>
      <span className={`font-serif text-xl font-bold leading-tight tracking-tight ${textColor}`}>
        Apel
        <span className="block -mt-0.5 font-sans text-sm font-semibold tracking-normal opacity-90">
          Catering
        </span>
      </span>
    </a>
  );
};
