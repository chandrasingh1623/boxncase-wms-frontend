import { MockSidebar } from "./mock-sidebar";
import {
  Package,
  Clock,
  Boxes,
  AlertTriangle,
  ChevronRight,
  Truck,
} from "lucide-react";

const statCards = [
  { label: "Orders Pending", value: "47", color: "blue", icon: Package },
  { label: "Picks Today", value: "12", color: "amber", icon: Clock },
  { label: "SKUs Active", value: "2,341", color: "green", icon: Boxes },
  { label: "Alerts", value: "3", color: "red", icon: AlertTriangle },
];

const colorMap: Record<string, { bg: string; text: string; iconBg: string }> = {
  blue: { bg: "bg-blue-50", text: "text-blue-700", iconBg: "bg-blue-100" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", iconBg: "bg-amber-100" },
  green: { bg: "bg-green-50", text: "text-green-700", iconBg: "bg-green-100" },
  red: { bg: "bg-red-50", text: "text-red-700", iconBg: "bg-red-100" },
};

const ordersData = [
  { id: "#BNC-4821", customer: "Artisan Provisions", items: 12, status: "Pending", priority: "Urgent" },
  { id: "#BNC-4819", customer: "Hudson Valley Cheese", items: 3, status: "Picking", priority: "Medium" },
  { id: "#SHP-1092", customer: "The Wedge Shop", items: 8, status: "Pending", priority: "Normal" },
];

const expiringItems = [
  { name: "Brie de Meaux 8oz", sku: "CH-0412", expiry: "Mar 28", days: 5 },
  { name: "Fresh Tagliatelle 500g", sku: "PA-0156", expiry: "Mar 30", days: 7 },
  { name: "Prosciutto di Parma", sku: "MT-0089", expiry: "Apr 2", days: 10 },
];

const lowStockItems = [
  { name: "Manuka Honey 500g", sku: "HN-0044", qty: 8, min: 20 },
  { name: "Prosciutto di Parma", sku: "MT-0089", qty: 16, min: 25 },
  { name: "Fresh Tagliatelle 500g", sku: "PA-0156", qty: 24, min: 30 },
];

export function StepDashboard({ phase = 0 }: { phase?: number }) {
  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden relative">
      <MockSidebar activeItem="Dashboard" />

      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Monday, March 23, 2026</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map((card) => {
            const c = colorMap[card.color];
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3"
              >
                <div className={`${c.iconBg} ${c.text} rounded-lg p-2`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  <p className="text-xs text-gray-500">{card.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Orders Needing Attention */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Orders Needing Attention</h2>
            <button className="text-xs text-blue-600 font-medium flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Order</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Customer</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Items</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Status</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Priority</th>
              </tr>
            </thead>
            <tbody>
              {ordersData.map((order, idx) => {
                const isHighlighted = phase >= 1 && idx === 0;
                return (
                  <tr
                    key={order.id}
                    className={`border-b border-gray-50 transition-all duration-300 ${
                      isHighlighted ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
                    }`}
                  >
                    <td className="text-sm font-medium text-gray-900 px-5 py-3">{order.id}</td>
                    <td className="text-sm text-gray-700 px-5 py-3">{order.customer}</td>
                    <td className="text-sm text-gray-700 px-5 py-3">{order.items}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          order.status === "Pending"
                            ? "bg-gray-100 text-gray-600"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          order.priority === "Urgent"
                            ? "bg-red-50 text-red-700"
                            : order.priority === "Medium"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {order.priority}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Row: Expiring Soon + Low Stock */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Expiring Soon */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900">Expiring Soon</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {expiringItems.map((item) => (
                <div key={item.sku} className="px-5 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-700">{item.expiry}</p>
                    <p className={`text-xs ${item.days <= 5 ? "text-red-600 font-medium" : "text-gray-500"}`}>
                      {item.days} days
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900">Low Stock</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {lowStockItems.map((item) => (
                <div key={item.sku} className="px-5 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-red-600 font-medium">{item.qty} units</p>
                    <p className="text-xs text-gray-500">Min: {item.min}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Phase 2: Detail Popover */}
      {phase >= 2 && (
        <div className="absolute bottom-6 right-6 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 border-l-4 border-l-blue-500 p-5 transition-all duration-300 z-10">
          <div className="flex items-center gap-2 mb-3">
            <Truck className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-bold text-gray-900">Order #BNC-4821</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Customer</span>
              <span className="font-medium text-gray-900">Artisan Provisions</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Items</span>
              <span className="font-medium text-gray-900">12</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Priority</span>
              <span className="font-medium text-red-600">Urgent</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Ship by</span>
              <span className="font-medium text-gray-900">Today</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
