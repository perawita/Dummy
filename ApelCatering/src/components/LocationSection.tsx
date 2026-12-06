import React from 'react';
import { MapPin, Phone, Clock, Truck, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const LocationSection: React.FC = () => {
  return (
    <section id="lokasi" className="bg-[#FFF9F1] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Symmetric Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#27833B]">
            Lokasi &amp; Layanan
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#173D25] sm:text-4xl">
            Lokasi Kami &amp; Area Layanan
          </h2>
          <p className="mt-3 text-base text-[#526052]">
            {BUSINESS_INFO.serviceArea}
          </p>
        </div>

        {/* Symmetric 3-Column Equal-Height Grid (2-col on tablet, 3-col on desktop) */}
        <div className="mt-9 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Business Info */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#173D25]/10 bg-white p-6 shadow-sm sm:p-7">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#173D25]">
                Informasi Kontak
              </h3>
              <p className="mt-1 text-xs text-[#526052]">
                Hubungi kami untuk konsultasi menu dan jadwal acara.
              </p>

              <ul className="mt-5 space-y-4 text-sm text-[#202820]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#27833B]" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#27833B]" />
                  <a
                    href={buildWhatsAppUrl(
                      `Halo ${BUSINESS_INFO.name}, saya ingin menanyakan info lokasi dan pengantaran.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#173D25] hover:text-[#27833B] hover:underline"
                  >
                    {BUSINESS_INFO.whatsappDisplay} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#27833B]" />
                  <span>{BUSINESS_INFO.operationalHours}</span>
                </li>
              </ul>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Halo ${BUSINESS_INFO.name}, saya ingin menanyakan area pengiriman.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-[#173D25]/15 bg-[#FFF9F1] px-4 py-2.5 text-xs font-semibold text-[#173D25] transition hover:bg-[#EDF5EA]"
            >
              Hubungi Admin via WhatsApp
            </a>
          </div>

          {/* Card 2: Google Maps Embed */}
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-[#173D25]/10 bg-white shadow-sm md:col-span-2 lg:col-span-1">
            <iframe
              title={`Peta Lokasi ${BUSINESS_INFO.name}`}
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0"
            />
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#173D25] shadow-md backdrop-blur-sm transition hover:bg-[#EDF5EA]"
            >
              <span>Lihat di Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#27833B]" />
            </a>
          </div>

          {/* Card 3: Delivery & Pickup Card */}
          <div className="flex flex-col items-center justify-center rounded-3xl border border-[#D5E4CE] bg-[#EDF5EA] p-6 text-center shadow-sm sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#27833B] shadow-sm">
              <Truck className="h-6 w-6" />
            </div>

            <h3 className="mt-4 font-serif text-xl font-bold text-[#173D25]">
              {BUSINESS_INFO.deliveryInfo.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#526052]">
              {BUSINESS_INFO.deliveryInfo.summary}
            </p>

            <div className="mt-5 w-full space-y-1.5 rounded-2xl bg-white/85 p-3.5 text-xs font-medium text-[#173D25]">
              <p>{BUSINESS_INFO.deliveryInfo.minOrderNote}</p>
              <p className="text-[#526052]">
                {BUSINESS_INFO.deliveryInfo.leadTimeNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
