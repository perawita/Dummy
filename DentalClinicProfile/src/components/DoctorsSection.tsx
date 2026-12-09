import { useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Stethoscope,
} from "lucide-react";
import { DOCTORS } from "../data/doctors";
import { CLINIC_INFO } from "../data/clinic";

interface DoctorsSectionProps {
  onSelectDoctor?: (doctorName: string) => void;
}

const MAX_INITIAL_DOCTORS = 4;

export function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const isMultiGrid = DOCTORS.length > 2;
  const hasMoreDoctors = DOCTORS.length > MAX_INITIAL_DOCTORS;
  const visibleDoctors =
    hasMoreDoctors && !showAll ? DOCTORS.slice(0, MAX_INITIAL_DOCTORS) : DOCTORS;

  const handleSelectDoctor = (doctorName: string) => {
    if (onSelectDoctor) {
      onSelectDoctor(doctorName);
    }
    const target =
      document.getElementById("reservasi-form") ??
      document.getElementById("reservasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="dokter"
      className="bg-[#FAF8F5] py-14 sm:py-18 border-b border-[#E6E0D4]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
              Dokter Praktik
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#4F4D47]">
              Jadwalkan konsultasi komunikatif sebelum tindakan bersama dokter kami.
            </p>
          </div>
          <a
            href="#reservasi-form"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#9A7222] hover:text-[#121417]"
          >
            <span>Atur Jadwal Konsultasi</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Real Clinic Consultation Room Photo (sticky on desktop so >2 doctors won't stretch it) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative h-72 sm:h-80 lg:h-[380px] overflow-hidden rounded-2xl border border-[#E6E0D4] bg-[#121417] shadow-sm">
              <img
                src="/images/consult-room.jpg"
                alt="Ruang Konsultasi Dokter New Life Dental Clinic Solo"
                className="h-full w-full object-cover object-center"
                loading="lazy"
                width={900}
                height={700}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121417]/90 via-[#121417]/40 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 text-left text-white">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8D5A3]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                  <span>Ruang Konsultasi Klinik</span>
                </p>
                <p className="mt-0.5 text-xs text-white/85">
                  Penjelasan kondisi gigi &amp; opsi perawatan secara transparan.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Adaptive Doctor Cards + Compact Consultation Bar */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className={`grid gap-4 ${
                isMultiGrid ? "sm:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {visibleDoctors.map((doc) => {
                const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Halo New Life Dental Clinic, saya ingin menanyakan jadwal praktik ${doc.name} untuk reservasi konsultasi.`
                )}`;

                return (
                  <article
                    key={doc.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E6E0D4] border-l-4 border-l-[#B5892E] bg-white p-5 transition-all hover:border-[#B5892E]/70 hover:shadow-sm"
                  >
                    <div>
                      <div
                        className={`flex gap-3 ${
                          isMultiGrid
                            ? "flex-col items-start"
                            : "flex-col sm:flex-row sm:items-start sm:justify-between"
                        }`}
                      >
                        <div className="text-left">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7222]">
                            {doc.role}
                          </span>
                          <h3 className="mt-0.5 text-lg font-bold text-[#121417]">
                            {doc.name}
                          </h3>
                        </div>

                        {!isMultiGrid && (
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleSelectDoctor(doc.name)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#121417] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#252930] cursor-pointer"
                            >
                              <CalendarCheck className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                              <span>Reservasi</span>
                            </button>

                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/60 hover:text-[#9A7222]"
                            >
                              <MessageCircle className="h-3.5 w-3.5 text-[#9A7222]" aria-hidden="true" />
                              <span>Tanya Jadwal</span>
                            </a>
                          </div>
                        )}
                      </div>

                      <dl
                        className={`mt-4 grid gap-2.5 border-t border-[#F0ECE3] pt-3.5 text-xs text-left ${
                          isMultiGrid ? "grid-cols-1" : "sm:grid-cols-2 sm:gap-4"
                        }`}
                      >
                        <div>
                          <dt className="text-[#5E5B54]">Fokus Perawatan</dt>
                          <dd className="mt-0.5 font-semibold text-[#121417]">
                            {doc.expertise}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#5E5B54]">Jadwal Praktik</dt>
                          <dd className="mt-0.5 font-medium text-[#4F4D47]">
                            {doc.scheduleNote}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {isMultiGrid && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F0ECE3] pt-3.5">
                        <button
                          type="button"
                          onClick={() => handleSelectDoctor(doc.name)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#121417] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#252930] cursor-pointer"
                        >
                          <CalendarCheck className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                          <span>Reservasi</span>
                        </button>

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/60 hover:text-[#9A7222]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#9A7222]" aria-hidden="true" />
                          <span>Tanya Jadwal</span>
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {hasMoreDoctors && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0D4] bg-white px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E] hover:text-[#9A7222] cursor-pointer"
                >
                  <span>
                    {showAll
                      ? "Tampilkan Lebih Ringkas"
                      : `Lihat Semua Dokter (${DOCTORS.length})`}
                  </span>
                  {showAll ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            {/* Compact Consultation Strip */}
            <div className="flex flex-col gap-3 rounded-xl border border-[#B5892E]/35 bg-[#F7F1E3]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between text-left">
              <div>
                <p className="text-xs font-bold text-[#121417]">
                  Belum yakin perawatan yang dibutuhkan?
                </p>
                <p className="mt-0.5 text-xs text-[#4F4D47]">
                  Konsultasikan keluhan Anda terlebih dahulu via WhatsApp admin (09.00–21.00 WIB).
                </p>
              </div>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Halo New Life Dental Clinic, saya ingin berkonsultasi terlebih dahulu mengenai kondisi gigi saya."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#B5892E]/50 bg-white px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#121417] hover:bg-[#121417] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#9A7222]" aria-hidden="true" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
