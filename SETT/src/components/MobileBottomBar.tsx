import { Home, Plane, Bus, FileCheck2, MessageCircle } from "lucide-react";

interface MobileBottomBarProps {
  activeSection: string;
}

const MOBILE_NAV = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "layanan", label: "Layanan", icon: Plane },
  { id: "armada-tour", label: "Bus & Tour", icon: Bus },
  { id: "visa", label: "Visa", icon: FileCheck2 },
  { id: "pemesanan", label: "Pesan", icon: MessageCircle },
];

export function MobileBottomBar({ activeSection }: MobileBottomBarProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE5EE] bg-white/95 backdrop-blur-md lg:hidden"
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
                isActive ? "text-[#1E6FB8]" : "text-[#4D6277] hover:text-[#0F2942]"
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
