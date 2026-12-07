export function ToothHeroArt() {
  return (
    <div
      className="relative mx-auto flex w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[360px] items-center justify-center select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 360"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="nldc-gold" x1="70" y1="90" x2="290" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4AF5A" />
            <stop offset="50%" stopColor="#B5892E" />
            <stop offset="100%" stopColor="#8F6A1E" />
          </linearGradient>
          <linearGradient id="nldc-crown-fill" x1="120" y1="85" x2="240" y2="195" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F1E3" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#EFE3C6" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Subtle architectural rings & warm halo */}
        <circle cx="180" cy="180" r="118" fill="#F7F1E3" fillOpacity="0.38" />
        <circle cx="180" cy="180" r="146" stroke="#E6E0D4" strokeWidth="1" />
        <g className="animate-orbit-slow">
          <circle
            cx="180"
            cy="180"
            r="164"
            stroke="#D9D1C1"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle cx="180" cy="16" r="3" fill="#B5892E" />
          <circle cx="180" cy="344" r="2.5" fill="#121417" fillOpacity="0.35" />
        </g>

        {/* Floating minimalist tooth silhouette */}
        <g className="animate-tooth-float">
          {/* Soft warm crown tint */}
          <path
            d="M132 110 C114 110, 102 128, 106 154 C109 172, 118 188, 124 206 C130 225, 134 256, 146 258 C156 260, 162 232, 170 214 C174 205, 186 205, 190 214 C198 232, 204 260, 214 258 C226 256, 230 225, 236 206 C242 188, 251 172, 254 154 C258 128, 246 110, 228 110 C212 110, 198 119, 180 119 C162 119, 148 110, 132 110 Z"
            fill="url(#nldc-crown-fill)"
          />

          {/* Crisp tooth outline */}
          <path
            d="M132 110 C114 110, 102 128, 106 154 C109 172, 118 188, 124 206 C130 225, 134 256, 146 258 C156 260, 162 232, 170 214 C174 205, 186 205, 190 214 C198 232, 204 260, 214 258 C226 256, 230 225, 236 206 C242 188, 251 172, 254 154 C258 128, 246 110, 228 110 C212 110, 198 119, 180 119 C162 119, 148 110, 132 110 Z"
            stroke="#121417"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle enamel cusp detail */}
          <path
            d="M150 132 C160 138, 172 139, 184 135"
            stroke="#9A7222"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />

          {/* Signature diagonal gold arc inspired by New Life logo */}
          <path
            className="animate-gold-pulse"
            d="M84 214 C142 198, 218 164, 276 114"
            stroke="url(#nldc-gold)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            className="animate-gold-pulse"
            cx="276"
            cy="114"
            r="3.5"
            fill="#B5892E"
          />
        </g>
      </svg>
    </div>
  );
}
