import React from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { TRAVEL_ROUTES, type TravelRoute } from '../data/routes';

interface RoutesSectionProps {
  onSelectRoute: (route: TravelRoute) => void;
}

export const RoutesSection: React.FC<RoutesSectionProps> = ({
  onSelectRoute,
}) => {
  return (
    <section
      id="rute"
      className="border-t border-[#0D4C6B]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0D4C6B] sm:text-4xl">
            Rute Perjalanan
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#5B6B79]">
            Contoh rute populer yang dapat dilayani. Rute tujuan lain dapat disesuaikan melalui konsultasi admin.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TRAVEL_ROUTES.map((route) => (
            <article
              key={route.id}
              className="flex flex-col justify-between rounded-lg border border-[#0D4C6B]/12 bg-[#F0F7FA] p-5 transition hover:border-[#0EA5E9]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0D4C6B] px-2.5 py-1 text-[11px] font-bold text-white">
                    {route.serviceType}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B6B79]">
                    <Clock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                    {route.estimatedDuration}
                  </span>
                </div>

                <h3 className="mt-3 flex flex-wrap items-center gap-2 text-lg font-extrabold text-[#0D4C6B]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>{route.origin}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
                  <span>{route.destination}</span>
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#5B6B79] sm:text-sm">
                  {route.notes}
                </p>
              </div>

              <div className="mt-5 flex justify-end border-t border-[#0D4C6B]/10 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectRoute(route)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0D4C6B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0EA5E9] cursor-pointer"
                >
                  <span>Pesan Rute Ini</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
