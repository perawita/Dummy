import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#080808] text-white border-b border-[#242424]"
    >
      {/* Ambient Ballroom & Stage Uplighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 65% at 75% 48%, rgba(212, 175, 55, 0.20) 0%, rgba(232, 213, 163, 0.08) 40%, rgba(8, 8, 8, 0) 76%), radial-gradient(ellipse 40% 50% at 75% 88%, rgba(212, 175, 55, 0.14) 0%, rgba(8, 8, 8, 0) 68%)",
        }}
      />

      {/* Grand Wedding Pelaminan Stage, Chandelier, Floral Arch & Uplight Beams */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 780"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="stage-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8D5A3" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="drape-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8D5A3" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="uplight-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#E8D5A3" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="bokeh-glow">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Stage Floor Uplight Beams */}
        <polygon points="815,780 865,240 930,240 890,780" fill="url(#uplight-beam)" />
        <polygon points="1270,780 1230,240 1295,240 1345,780" fill="url(#uplight-beam)" />
        <polygon points="1020,780 1055,210 1105,210 1140,780" fill="url(#uplight-beam)" opacity="0.7" />

        {/* Silk Backdrop Drapery */}
        <g opacity="0.55">
          <path d="M740 0 Q768 250 750 610" fill="none" stroke="url(#drape-fade)" strokeWidth="26" />
          <path d="M792 0 Q810 240 796 570" fill="none" stroke="url(#drape-fade)" strokeWidth="14" />
          <path d="M1368 0 Q1340 250 1358 610" fill="none" stroke="url(#drape-fade)" strokeWidth="26" />
          <path d="M1318 0 Q1300 240 1314 570" fill="none" stroke="url(#drape-fade)" strokeWidth="14" />
        </g>

        {/* Grand Pelaminan Architectural Arches & Pillars */}
        <g opacity="0.85">
          <path
            d="M800 720 L800 340 C800 160, 930 60, 1080 60 C1230 60, 1360 160, 1360 340 L1360 720"
            fill="none"
            stroke="url(#stage-gold)"
            strokeWidth="2"
          />
          <path
            d="M845 720 L845 355 C845 200, 955 108, 1080 108 C1205 108, 1315 200, 1315 355 L1315 720"
            fill="none"
            stroke="url(#stage-gold)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <path
            d="M895 720 L895 375 C895 245, 980 160, 1080 160 C1180 160, 1265 245, 1265 375 L1265 720"
            fill="none"
            stroke="url(#stage-gold)"
            strokeWidth="1.4"
          />

          {/* Stage Pedestal & Steps */}
          <path d="M760 720 L1400 720" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M720 748 L1440 748" stroke="#E8D5A3" strokeOpacity="0.2" strokeWidth="1" />

          {/* Pelaminan Sofa / Center Seat Silhouette */}
          <path
            d="M1010 720 L1010 660 C1010 638, 1035 628, 1080 628 C1125 628, 1150 638, 1150 660 L1150 720"
            fill="#141414"
            fillOpacity="0.65"
            stroke="#D4AF37"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <path
            d="M995 685 L1165 685"
            stroke="#E8D5A3"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </g>

        {/* Floral Garland Clusters on Arch & Stage */}
        <g fill="#F8F5EF" fillOpacity="0.16" stroke="#D4AF37" strokeOpacity="0.38" strokeWidth="1">
          {/* Top Arch Crown Floral */}
          <circle cx="1080" cy="60" r="16" />
          <circle cx="1055" cy="64" r="11" />
          <circle cx="1105" cy="64" r="11" />
          <circle cx="1034" cy="70" r="8" />
          <circle cx="1126" cy="70" r="8" />

          {/* Left Pillar Floral Arrangement */}
          <circle cx="895" cy="560" r="14" />
          <circle cx="882" cy="575" r="10" />
          <circle cx="910" cy="578" r="9" />
          <circle cx="895" cy="712" r="16" />
          <circle cx="875" cy="716" r="11" />
          <circle cx="918" cy="716" r="11" />

          {/* Right Pillar Floral Arrangement */}
          <circle cx="1265" cy="560" r="14" />
          <circle cx="1278" cy="575" r="10" />
          <circle cx="1250" cy="578" r="9" />
          <circle cx="1265" cy="712" r="16" />
          <circle cx="1245" cy="716" r="11" />
          <circle cx="1288" cy="716" r="11" />
        </g>

        {/* Swaying Crystal Chandelier Centerpiece */}
        <g className="animate-chandelier-sway">
          <line x1="1080" y1="0" x2="1080" y2="115" stroke="#E8D5A3" strokeOpacity="0.35" strokeWidth="1.5" />
          <path
            d="M1010 135 Q1080 162 1150 135"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M1032 162 Q1080 184 1128 162"
            fill="none"
            stroke="#E8D5A3"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <g stroke="#E8D5A3" strokeOpacity="0.3" strokeWidth="1">
            <line x1="1010" y1="135" x2="1010" y2="180" />
            <line x1="1042" y1="146" x2="1042" y2="200" />
            <line x1="1080" y1="115" x2="1080" y2="225" />
            <line x1="1118" y1="146" x2="1118" y2="200" />
            <line x1="1150" y1="135" x2="1150" y2="180" />
          </g>

          <circle cx="1010" cy="182" r="13" fill="url(#bokeh-glow)" className="animate-bokeh-1" />
          <circle cx="1042" cy="204" r="16" fill="url(#bokeh-glow)" className="animate-bokeh-2" />
          <circle cx="1080" cy="228" r="24" fill="url(#bokeh-glow)" className="animate-bokeh-3" />
          <circle cx="1118" cy="204" r="16" fill="url(#bokeh-glow)" className="animate-bokeh-1" />
          <circle cx="1150" cy="182" r="13" fill="url(#bokeh-glow)" className="animate-bokeh-2" />
        </g>

        {/* Ambient Fairy Lights & Golden Bokeh */}
        <g>
          <circle cx="855" cy="275" r="11" fill="url(#bokeh-glow)" className="animate-bokeh-2" />
          <circle cx="1305" cy="285" r="12" fill="url(#bokeh-glow)" className="animate-bokeh-3" />
          <circle cx="940" cy="435" r="9" fill="url(#bokeh-glow)" className="animate-bokeh-1" />
          <circle cx="1220" cy="445" r="9" fill="url(#bokeh-glow)" className="animate-bokeh-2" />
          <circle cx="895" cy="560" r="15" fill="url(#bokeh-glow)" className="animate-bokeh-3" />
          <circle cx="1265" cy="560" r="15" fill="url(#bokeh-glow)" className="animate-bokeh-1" />
          <circle cx="1080" cy="590" r="18" fill="url(#bokeh-glow)" className="animate-bokeh-2" />
          <circle cx="775" cy="650" r="13" fill="url(#bokeh-glow)" className="animate-bokeh-1" />
          <circle cx="1375" cy="645" r="14" fill="url(#bokeh-glow)" className="animate-bokeh-3" />
        </g>
      </svg>

      {/* Left Readability Scrim & Bottom Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-transparent lg:w-[68%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8 lg:pt-36 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 text-left">
            <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-[#E8D5A3]">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Pekanbaru, Riau — Wedding Organizer &amp; Event Decoration</span>
            </p>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
              Mewujudkan Perayaan{" "}
              <span className="font-script text-5xl sm:text-6xl lg:text-[66px] font-normal text-[#D4AF37] px-1">
                Wedding
              </span>{" "}
              &amp; Dekorasi Acara yang Berkelas
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D2CCC0] sm:text-lg">
              {BUSINESS_INFO.name} menghadirkan layanan Wedding Organizer, dekorasi
              pelaminan dan berbagai acara, Make Up Artist, serta hantaran dalam satu
              koordinasi terpadu di Kota Pekanbaru.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#konsultasi"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#080808] transition-colors hover:bg-[#E8D5A3]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Konsultasi via WhatsApp</span>
              </a>

              <a
                href="#paket"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#242424] bg-[#141414]/85 backdrop-blur-xs px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:bg-[#1E1E1E]"
              >
                <span>Lihat Pilihan Paket</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </a>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:gap-6">
              <div>
                <dt className="text-[11px] sm:text-xs text-[#9E978B]">Layanan Inti</dt>
                <dd className="mt-1 font-display text-base sm:text-xl font-semibold text-white">
                  WO &amp; Dekorasi
                </dd>
              </div>
              <div>
                <dt className="text-[11px] sm:text-xs text-[#9E978B]">Tata Rias</dt>
                <dd className="mt-1 font-display text-base sm:text-xl font-semibold text-white">
                  @putriadhika
                </dd>
              </div>
              <div>
                <dt className="text-[11px] sm:text-xs text-[#9E978B]">Seserahan</dt>
                <dd className="mt-1 font-display text-base sm:text-xl font-semibold text-white">
                  @platinum.hantaran
                </dd>
              </div>
            </dl>
          </div>

          <div className="hidden lg:block lg:col-span-5 h-72" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
