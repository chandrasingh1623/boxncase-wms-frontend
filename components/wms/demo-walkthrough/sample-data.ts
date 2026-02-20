export const products = [
  { emoji: "\u{1F9C0}", name: "Brie de Meaux 8oz", sku: "CH-0412", qty: 48, zone: "COLD", expiry: "Mar 28", zoneColor: "blue" },
  { emoji: "\u{1F36B}", name: "Callebaut 70% Dark 5kg", sku: "CC-2201", qty: 124, zone: "DRY", expiry: "Nov 2026", zoneColor: "amber" },
  { emoji: "\u{1F969}", name: "Prosciutto di Parma", sku: "MT-0089", qty: 16, zone: "COLD", expiry: "Apr 2", zoneColor: "blue" },
  { emoji: "\u{1FAD2}", name: "Castelvetrano Olives 1kg", sku: "OL-0331", qty: 72, zone: "DRY", expiry: "Dec 2026", zoneColor: "amber" },
  { emoji: "\u{1F35D}", name: "Fresh Tagliatelle 500g", sku: "PA-0156", qty: 24, zone: "COLD", expiry: "Mar 30", zoneColor: "blue" },
  { emoji: "\u2615", name: "La Colombe Draft Latte", sku: "BV-0892", qty: 96, zone: "COLD", expiry: "Jun 2026", zoneColor: "blue" },
  { emoji: "\u{1F36F}", name: "Manuka Honey 500g", sku: "HN-0044", qty: 8, zone: "DRY", expiry: "Feb 2027", zoneColor: "amber" },
  { emoji: "\u{1F9C8}", name: "Isigny Butter 250g", sku: "DA-0223", qty: 36, zone: "COLD", expiry: "Apr 15", zoneColor: "blue" },
];

export const orders = [
  { id: "#BNC-4821", customer: "Artisan Provisions", items: 12, source: "BNC", status: "Pending", priority: "high" },
  { id: "#BNC-4819", customer: "Hudson Valley Cheese", items: 3, source: "BNC", status: "Picking", priority: "medium" },
  { id: "#SHP-1092", customer: "The Wedge Shop", items: 8, source: "Shopify", status: "Pending", priority: "none" },
  { id: "#BNC-4817", customer: "Pacific Craft Bev", items: 8, source: "BNC", status: "Pending", priority: "high" },
  { id: "#BNC-4815", customer: "Blue Hen Foods", items: 5, source: "BNC", status: "Packed", priority: "none" },
  { id: "#SHP-1091", customer: "Corner Market", items: 2, source: "Shopify", status: "Shipped", priority: "none" },
];

export const sidebarItems = [
  { icon: "BarChart3", label: "Dashboard", active: false },
  { icon: "Package", label: "Products", active: false },
  { icon: "ClipboardList", label: "Orders", active: false },
  { icon: "Search", label: "Inventory", active: false },
  { icon: "PackagePlus", label: "Receiving", active: false },
  { icon: "MapPin", label: "Locations", active: false },
  { icon: "TrendingUp", label: "Analytics", active: false },
  { icon: "Settings", label: "Settings", active: false },
];

export const zoneBadgeColors: Record<string, string> = {
  DRY: "bg-amber-50 text-amber-700",
  COLD: "bg-blue-50 text-blue-700",
  FROZEN: "bg-purple-50 text-purple-700",
};

export const statusBadgeColors: Record<string, string> = {
  Pending: "bg-gray-100 text-gray-600",
  Picking: "bg-yellow-50 text-yellow-700",
  Packed: "bg-blue-50 text-blue-700",
  Shipped: "bg-green-50 text-green-700",
};

export const sourceBadgeColors: Record<string, string> = {
  BNC: "bg-blue-50 text-blue-700",
  Shopify: "bg-purple-50 text-purple-700",
  Manual: "bg-gray-100 text-gray-600",
};
