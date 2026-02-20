import {
  BarChart3,
  Package,
  ClipboardList,
  Search,
  PackagePlus,
  MapPin,
  TrendingUp,
  Settings,
} from "lucide-react";

const icons: Record<string, React.ElementType> = {
  BarChart3,
  Package,
  ClipboardList,
  Search,
  PackagePlus,
  MapPin,
  TrendingUp,
  Settings,
};

const items = [
  { icon: "BarChart3", label: "Dashboard" },
  { icon: "Package", label: "Products" },
  { icon: "ClipboardList", label: "Orders" },
  { icon: "Search", label: "Inventory" },
  { icon: "PackagePlus", label: "Receiving" },
  { icon: "MapPin", label: "Locations" },
  { icon: "TrendingUp", label: "Analytics" },
  { icon: "Settings", label: "Settings" },
];

export function MockSidebar({ activeItem }: { activeItem: string }) {
  return (
    <div className="w-48 bg-[#0a1628] text-white flex-shrink-0 hidden md:flex flex-col">
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="BoxNCase" className="h-6 w-auto brightness-0 invert" />
          <span className="font-semibold text-sm">BoxNCase WMS</span>
        </div>
      </div>
      <nav className="flex-1 p-2 space-y-0.5">
        {items.map((item) => {
          const Icon = icons[item.icon];
          const isActive = item.label === activeItem;
          return (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-[#004aad] text-white"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
