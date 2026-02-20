import { AlertTriangle } from "lucide-react";
import { MockSidebar } from "./mock-sidebar";

const stats = [
  { value: "47", label: "Orders Pending", color: "border-blue-500", bg: "bg-blue-50", text: "text-blue-700" },
  { value: "12", label: "Picks Today", color: "border-amber-500", bg: "bg-amber-50", text: "text-amber-700" },
  { value: "2,341", label: "SKUs Active", color: "border-green-500", bg: "bg-green-50", text: "text-green-700" },
  { value: "3", label: "Alerts", color: "border-red-500", bg: "bg-red-50", text: "text-red-600", alert: true },
];

const attentionOrders = [
  { id: "#BNC-4821", customer: "Artisan Provisions", items: 12 },
  { id: "#BNC-4819", customer: "Hudson Valley Cheese", items: 3 },
  { id: "#BNC-4817", customer: "Pacific Craft Bev", items: 8 },
];

const expiringSoon = [
  { name: "Brie de Meaux", days: 3, urgent: true },
  { name: "Prosciutto", days: 5, urgent: false },
  { name: "Fresh Pasta", days: 7, urgent: false },
];

const lowStock = [
  { name: "Oat Milk", qty: 12 },
  { name: "Granola", qty: 8 },
  { name: "Honey", qty: 5 },
];

export function StepDashboard() {
  return (
    <div className="flex h-full bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
      <MockSidebar activeItem="Dashboard" />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <span className="text-sm text-gray-500">March 2026</span>
        </div>

        <div className="px-6 space-y-5 pb-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className={`bg-white rounded-lg border border-gray-200 border-l-4 ${s.color} p-4`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-2xl font-bold ${s.text}`}>{s.value}</span>
                  {s.alert && <AlertTriangle className="w-5 h-5 text-red-500" />}
                </div>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Orders Needing Attention */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-4 py-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900">Orders Needing Attention</h2>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2">Order</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2">Customer</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-right px-4 py-2">Items</th>
                </tr>
              </thead>
              <tbody>
                {attentionOrders.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 last:border-0">
                    <td className="text-sm font-medium text-blue-600 px-4 py-2.5">{o.id}</td>
                    <td className="text-sm text-gray-700 px-4 py-2.5">{o.customer}</td>
                    <td className="text-sm text-gray-500 text-right px-4 py-2.5">{o.items} items</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Expiring Soon & Low Stock */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Expiring Soon */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-3 border-b border-gray-100">
                <h2 className="text-sm font-semibold text-gray-900">Expiring Soon</h2>
              </div>
              <div className="p-4 space-y-2.5">
                {expiringSoon.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{item.name}</span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        item.urgent
                          ? "bg-red-50 text-red-700"
                          : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {item.days} days
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Low Stock */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-3 border-b border-gray-100">
                <h2 className="text-sm font-semibold text-gray-900">Low Stock</h2>
              </div>
              <div className="p-4 space-y-2.5">
                {lowStock.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{item.name}</span>
                    <span
                      className={`text-sm font-medium ${
                        item.qty < 10 ? "text-red-600" : "text-gray-600"
                      }`}
                    >
                      {item.qty} units
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
