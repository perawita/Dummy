interface LogoProps {
  variant?: "default" | "light";
  size?: "sm" | "md";
  compact?: boolean;
}

export function Logo({ variant = "default", size = "md", compact = false }: LogoProps) {
  const imgSize = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const titleColor = variant === "light" ? "text-white" : "text-[#121417]";
  const subColor = variant === "light" ? "text-[#D4AF5A]" : "text-[#9A7222]";

  return (
    <a
      href="#beranda"
      className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5892E] rounded-full"
      aria-label="New Life Dental Clinic — Kembali ke Beranda"
    >
      <div
        className={`${imgSize} shrink-0 overflow-hidden rounded-full border border-[#B5892E]/40 bg-black flex items-center justify-center`}
      >
        <img
          src="/images/nldc-logo.webp"
          alt="Logo New Life Dental Clinic"
          className="h-full w-full object-cover"
          width={44}
          height={44}
        />
      </div>
      {!compact && (
        <div className="leading-tight whitespace-nowrap">
          <span className={`block text-base sm:text-lg font-bold tracking-tight ${titleColor}`}>
            New Life
          </span>
          <span className={`block text-xs font-semibold tracking-wide ${subColor}`}>
            Dental Clinic
          </span>
        </div>
      )}
    </a>
  );
}
