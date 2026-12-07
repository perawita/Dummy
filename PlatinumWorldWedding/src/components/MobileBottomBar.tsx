import { Home, Sparkles, Package, Images, MessageCircle } from "lucide-react";

interface MobileBottomBarProps {
  activeSection: string;
}

const MOBILE_NAV = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "layanan", label: "Layanan", icon: Sparkles },
  { id: "paket", label: "Paket", icon: Package },
  { id: "portofolio", label: "Portofolio", icon: Images },
  { id: "konsultasi", label: "Konsultasi", icon: MessageCircle },
];

export function MobileBottomBar({ activeSection }: MobileBottomBarProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#242424] bg-[#080808]/95 backdrop-blur-md lg:hidden"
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
              className={`flex min-h-[52px] flex-col items-center justify-center gap-1 py-1.5 text-[11px] font-medium transition-colors ${
                isActive ? "text-[#D4AF37]" : "text-[#A09A8E] hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.1 : 1.7} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
