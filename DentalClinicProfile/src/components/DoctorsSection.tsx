import { MessageCircle } from "lucide-react";
import { DOCTORS } from "../data/doctors";
import { CLINIC_INFO } from "../data/clinic";

interface DoctorsSectionProps {
  onSelectDoctor?: (doctorName: string) => void;
}

export function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  const handleSelectDoctor = (doctorName: string) => {
    if (onSelectDoctor) {
      onSelectDoctor(doctorName);
    }
    const target = document.getElementById("reservasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="dokter" className="bg-white py-16 sm:py-20 border-b border-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
            Profil Dokter Klinik
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4F4D47]">
            Kenali dokter gigi yang melayani konsultasi dan perawatan di New Life Dental
            Clinic. Foto resmi, gelar lengkap, riwayat pendidikan, dan jadwal praktik
            tetap dapat dilengkapi sesuai data terverifikasi dari klinik.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DOCTORS.map((doc) => {
            const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Halo New Life Dental Clinic, saya ingin menanyakan jadwal praktik ${doc.name} untuk reservasi konsultasi.`
            )}`;

            const initials = doc.name
              .replace(/^drg\.\s*/i, "")
              .split(" ")
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase() ?? "")
              .join("");

            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6E0D4] bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#121417] text-lg font-bold tracking-tight text-[#D4AF5A] border border-[#B5892E]/30">
                      {initials}
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-[#121417]">{doc.name}</h3>
                      <p className="text-sm font-medium text-[#9A7222]">{doc.role}</p>
                    </div>
                  </div>

                  <dl className="mt-5 divide-y divide-[#E6E0D4] border-t border-[#E6E0D4] text-sm">
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[#5E5B54]">
                        Fokus Layanan
                      </dt>
                      <dd className="mt-0.5 text-[#121417]">{doc.expertise}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[#5E5B54]">
                        Kualifikasi &amp; Foto Resmi
                      </dt>
                      <dd className="mt-0.5 text-[#4F4D47]">{doc.qualificationNote}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs font-semibold text-[#5E5B54]">
                        Jadwal Praktik
                      </dt>
                      <dd className="mt-0.5 text-[#4F4D47]">{doc.scheduleNote}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E6E0D4] pt-4">
                  <button
                    type="button"
                    onClick={() => handleSelectDoctor(doc.name)}
                    className="inline-flex items-center justify-center rounded-lg bg-[#121417] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#252930] cursor-pointer"
                  >
                    Pilih untuk Reservasi
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/50 hover:bg-[#F7F1E3]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#9A7222]" />
                    <span>Tanya Jadwal Dokter</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
