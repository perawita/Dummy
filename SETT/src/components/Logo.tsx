interface LogoProps {
  variant?: "default" | "light";
  size?: "sm" | "md";
}

export function Logo({ variant = "default", size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const svgSize = size === "sm" ? "h-6 w-6" : "h-7 w-7";
  const titleColor = variant === "light" ? "text-white" : "text-[#0F2942]";
  const subColor = variant === "light" ? "text-[#F5B942]" : "text-[#1E6FB8]";

  return (
    <a
      href="#beranda"
      className="inline-flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6FB8]"
      aria-label="Star Express Tours & Travel — Kembali ke Beranda"
    >
      <div
        className={`${iconSize} shrink-0 rounded-full border border-[#E59500]/70 bg-[#0F2942] flex items-center justify-center`}
      >
        <svg viewBox="0 0 40 40" className={svgSize} fill="none" aria-hidden="true">
          {/* Express Flight Sweep Arc */}
          <path
            d="M7 27 C12 31, 24 29, 32 15"
            stroke="#3894D8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M10 14 C16 9, 25 9, 31 14"
            stroke="#F5B942"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          {/* Crisp Express Guiding Star */}
          <path
            d="M21 7 L23.6 15.2 L32 16.5 L24.8 20.8 L26.6 29 L21 23.6 L15.4 29 L17.2 20.8 L10 16.5 L18.4 15.2 Z"
            fill="#E59500"
          />
          <circle cx="32" cy="14" r="2" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="leading-tight whitespace-nowrap">
        <span className={`block text-base font-bold tracking-tight ${titleColor}`}>
          Star Express
        </span>
        <span className={`block text-[11px] font-semibold tracking-wide ${subColor}`}>
          Tours &amp; Travel
        </span>
      </div>
    </a>
  );
}
