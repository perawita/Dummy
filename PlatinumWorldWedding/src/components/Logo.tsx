interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

export function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const iconDim = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const textMain = variant === "dark" ? "text-white" : "text-[#080808]";
  const textSub = variant === "dark" ? "text-[#E8D5A3]" : "text-[#8F6D1B]";

  return (
    <a
      href="#beranda"
      className="inline-flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      aria-label="Platinum World Wedding — Kembali ke Beranda"
    >
      <div
        className={`${iconDim} shrink-0 rounded-full border border-[#D4AF37]/55 bg-[#080808] flex items-center justify-center`}
      >
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M8 27 L10.5 14.5 L16 20 L20 11 L24 20 L29.5 14.5 L32 27 Z"
            stroke="#D4AF37"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="12" r="1.4" fill="#E8D5A3" />
          <circle cx="20" cy="8.8" r="1.6" fill="#E8D5A3" />
          <circle cx="29.5" cy="12" r="1.4" fill="#E8D5A3" />
          <line
            x1="9"
            y1="30.5"
            x2="31"
            y2="30.5"
            stroke="#D4AF37"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="leading-none whitespace-nowrap">
        <span
          className={`font-display block text-base sm:text-lg font-bold tracking-wider uppercase ${textMain}`}
        >
          Platinum World
        </span>
        <span className={`font-script block text-sm sm:text-base leading-none ${textSub}`}>
          Wedding
        </span>
      </div>
    </a>
  );
}
