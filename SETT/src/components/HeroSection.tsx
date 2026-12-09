import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bus,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  MapPin,
  MessageCircle,
  Plane,
} from "lucide-react";
import { TRAVEL_BUSINESS } from "../data/travel";

const HERO_SLIDES = [
  {
    id: "tiket",
    label: "Tiket",
    icon: Plane,
    image: "/images/hero-flight.jpg",
    title: "Tiket Pesawat Domestik & Internasional",
    subtitle: "Keberangkatan dari & menuju Manado (MDC)",
    points: [
      "Cek jadwal & rute transit terbaik",
      "Pemesanan perorangan maupun grup kantor/keluarga",
    ],
    waText: "Halo Star Express Tours & Travel, saya ingin cek jadwal & harga tiket pesawat.",
  },
  {
    id: "visa",
    label: "Visa",
    icon: FileCheck2,
    image: "/images/hero-visa.jpg",
    title: "Pendampingan Pengurusan Visa",
    subtitle: "Cek syarat dokumen hingga siap berangkat",
    points: [
      "Cek daftar dokumen sesuai negara tujuan",
      "Pantau proses hingga visa siap digunakan",
    ],
    waText: "Halo Star Express Tours & Travel, saya ingin konsultasi pengurusan visa.",
  },
  {
    id: "bus",
    label: "Bus Wisata",
    icon: Bus,
    image: "/images/bus-big.jpg",
    title: "Sewa Bus Pariwisata Manado & Sulut",
    subtitle: "Armada rombongan keluarga, kantor & gereja",
    points: [
      "Untuk wisata keluarga, kantor & kegiatan gereja",
      "Sewa harian atau multi-hari sesuai rute",
    ],
    waText: "Halo Star Express Tours & Travel, saya ingin menanyakan sewa bus pariwisata.",
  },
  {
    id: "tour",
    label: "Tour",
    icon: Compass,
    image: "/images/tour-bunaken.jpg",
    title: "Paket Tour Bunaken, Minahasa & Asia",
    subtitle: "Itinerary fleksibel sesuai kebutuhan grup",
    points: [
      "Itinerary fleksibel menyesuaikan jumlah peserta",
      "Tersedia opsi lengkap tiket, hotel & transport",
    ],
    waText: "Halo Star Express Tours & Travel, saya ingin bertanya mengenai paket tour.",
  },
] as const;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#0F2942] text-white border-b border-[#1A3B5C]"
    >
      {/* Full-Bleed Sliding Background Scenes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="flex h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div key={slide.id} className="h-full w-full shrink-0">
              <img
                src={slide.image}
                alt=""
                className="h-full w-full object-cover opacity-55"
              />
            </div>
          ))}
        </div>

        {/* Readability Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2942] via-[#0F2942]/85 to-[#0F2942]/35" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#081726]/95 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-14 lg:px-8 lg:pt-36 lg:pb-16">
        <div className="max-w-2xl text-left">
          <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F5B942]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Jl. Martadinata No.18, Manado • Kam–Sel 08.00–21.00 WITA</span>
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            Tiket Pesawat, Visa &amp; Bus Pariwisata Manado
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD8E6] sm:text-lg">
            Satu pintu untuk perjalanan perorangan maupun rombongan di Sulawesi Utara
            hingga mancanegara.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#pemesanan"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E59500] px-6 py-3.5 text-sm font-bold text-[#0F2942] transition-colors hover:bg-[#f2a81d]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Pesan via WhatsApp</span>
            </a>

            <a
              href="#armada-tour"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-xs px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <span>Lihat Bus &amp; Paket Tour</span>
              <ArrowRight className="h-4 w-4 text-[#F5B942]" />
            </a>
          </div>
        </div>

        {/* Integrated Sliding Service Strip (No Card Box) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-12 border-t border-white/15 pt-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Pilih slide layanan"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const Icon = slide.icon;
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#E59500] text-[#0F2942]"
                        : "bg-white/10 text-[#CBD8E6] hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{slide.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Slide sebelumnya"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Slide berikutnya"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Sliding Content Track */}
          <div className="mt-4 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {HERO_SLIDES.map((slide) => (
                <div
                  key={slide.id}
                  className="w-full shrink-0 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
                >
                  <div className="text-left">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      {slide.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#CBD8E6]">{slide.subtitle}</p>
                    <ul className="mt-3 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-6 text-xs text-[#E2EBF4]">
                      {slide.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E59500]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="shrink-0">
                    <a
                      href={`https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                        slide.waText
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#F5B942]/50 bg-[#081726]/70 px-5 py-2.5 text-xs font-bold text-[#F5B942] transition-colors hover:bg-[#E59500] hover:text-[#0F2942]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Tanya {slide.label}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
