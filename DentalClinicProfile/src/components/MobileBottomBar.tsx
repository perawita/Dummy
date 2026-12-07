import { Home, Stethoscope, Users, CalendarCheck, MapPin } from "lucide-react";

interface MobileBottomBarProps {
  activeSection: string;
}

const MOBILE_NAV = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "layanan", label: "Layanan", icon: Stethoscope },
  { id: "dokter", label: "Dokter", icon: Users },
  { id: "reservasi", label: "Reservasi", icon: CalendarCheck },
  { id: "kontak", label: "Lokasi", icon: MapPin },
];

export function MobileBottomBar({ activeSection }: MobileBottomBarProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E6E0D4] bg-white/95 backdrop-blur-md lg:hidden"
      aria-label="Navigasi cepat mobile"
    >
      <div className="grid grid-cols-5">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex min-h-[52px] flex-col items-center justify-center gap-1 py-1.5 text-[11px] font-semibold transition-colors ${
                isActive ? "text-[#9A7222]" : "text-[#5E5B54] hover:text-[#121417]"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
