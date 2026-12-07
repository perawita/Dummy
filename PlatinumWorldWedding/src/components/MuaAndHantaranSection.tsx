import { Award, ExternalLink, Instagram, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";

export function MuaAndHantaranSection() {
  return (
    <section
      id="mua-hantaran"
      className="bg-white py-16 sm:py-20 text-[#080808] border-t border-[#E2DACB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl">
            Layanan Terintegrasi: MUA &amp; Hantaran
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#47433D]">
            Selain perencanaan dan dekorasi acara, Platinum World Wedding terhubung
            langsung dengan layanan Make Up Artist dan penataan hantaran agar seluruh
            elemen acara tampil serasi.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* MUA Card */}
          <article className="flex flex-col justify-between rounded-xl border border-[#E2DACB] bg-[#F8F5EF] p-6 sm:p-8 text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9C7A1F]">
                Make Up Artist
              </p>
              <h3 className="font-display mt-1.5 text-2xl sm:text-3xl font-bold text-[#080808]">
                Putri Adhika ({BUSINESS_INFO.instagrams.mua.handle})
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#47433D]">
                Menangani tata rias pengantin untuk akad, resepsi, lamaran, dan acara
                khusus dengan hasil riasan yang rapi, tahan lama, dan menyesuaikan
                karakter wajah serta busana.
              </p>

              <div className="mt-5 rounded-lg border border-[#E2DACB] bg-white p-4">
                <div className="flex items-start gap-2.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7A1F]" />
                  <div className="text-xs leading-relaxed text-[#47433D]">
                    <p className="font-semibold text-[#080808]">
                      Keterangan Sertifikasi:
                    </p>
                    <p className="mt-0.5">
                      Certified MUA BNSP &amp; Certified MUA by Precious Makeup Academy.{" "}
                      <span className="text-[#7A7469]">
                        (Detail sertifikasi dan bukti pendukung siap dilengkapi sesuai
                        konfirmasi pemilik usaha.)
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2DACB] pt-5">
              <a
                href={BUSINESS_INFO.instagrams.mua.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#080808] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#242424]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Portofolio {BUSINESS_INFO.instagrams.mua.handle}</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Halo Platinum World Wedding, saya ingin berkonsultasi mengenai jadwal & layanan Make Up Artist (@putriadhika)."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD4C6] bg-white px-4 py-2.5 text-xs font-semibold text-[#080808] transition-colors hover:border-[#D4AF37]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#9C7A1F]" />
                <span>Booking MUA</span>
              </a>
            </div>
          </article>

          {/* Hantaran Card */}
          <article className="flex flex-col justify-between rounded-xl border border-[#E2DACB] bg-[#F8F5EF] p-6 sm:p-8 text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9C7A1F]">
                Hantaran &amp; Seserahan
              </p>
              <h3 className="font-display mt-1.5 text-2xl sm:text-3xl font-bold text-[#080808]">
                Platinum Hantaran ({BUSINESS_INFO.instagrams.hantaran.handle})
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#47433D]">
                Layanan penataan box hantaran lamaran dan seserahan pernikahan dengan
                desain yang rapi, berkelas, dan dapat disesuaikan dengan warna tema
                dekorasi acara Anda.
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#E2DACB] pt-4 text-xs text-[#242424]">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>Pilihan desain kotak hantaran dan aksen dekoratif serasi</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>Penataan isi seserahan aman dan proporsional</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>Dapat dipadukan dengan paket lamaran atau pernikahan</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2DACB] pt-5">
              <a
                href={BUSINESS_INFO.instagrams.hantaran.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#080808] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#242424]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Galeri {BUSINESS_INFO.instagrams.hantaran.handle}</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Halo Platinum World Wedding, saya ingin berkonsultasi mengenai layanan Hantaran (@platinum.hantaran)."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD4C6] bg-white px-4 py-2.5 text-xs font-semibold text-[#080808] transition-colors hover:border-[#D4AF37]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#9C7A1F]" />
                <span>Konsultasi Hantaran</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
