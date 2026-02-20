import { Search, ChevronDown, Plus, Upload } from "lucide-react";
import { MockSidebar } from "./mock-sidebar";
import { products, zoneBadgeColors } from "./sample-data";

function isExpiringSoon(expiry: string): boolean {
  const month = expiry.split(" ")[0];
  const day = parseInt(expiry.split(" ")[1], 10);
  // Treat Mar with day <= 30 as within 7 days (relative to ~Mar 23 2026)
  return month === "Mar" && !isNaN(day) && day <= 30;
}

export function StepProducts() {
  return (
    <div className="flex h-full bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
      <MockSidebar activeItem="Products" />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h1 className="text-2xl font-bold text-gray-900">Products (2,341)</h1>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </button>
          </div>
        </div>

        <div className="px-6 space-y-4 pb-6">
          {/* Search & Filters */}
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                readOnly
              />
            </div>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-lg">
              Filter
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-lg">
              Sort
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50">
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5 w-8"></th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Product</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">SKU</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-right px-4 py-2.5">Qty</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Zone</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Expiry</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.sku} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-2.5 text-base">{p.emoji}</td>
                    <td className="text-sm font-medium text-gray-900 px-4 py-2.5">{p.name}</td>
                    <td className="text-sm text-gray-500 px-4 py-2.5 font-mono">{p.sku}</td>
                    <td className="text-sm text-gray-700 text-right px-4 py-2.5">{p.qty}</td>
                    <td className="px-4 py-2.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${zoneBadgeColors[p.zone] || "bg-gray-100 text-gray-600"}`}>
                        {p.zone}
                      </span>
                    </td>
                    <td className={`text-sm px-4 py-2.5 ${isExpiringSoon(p.expiry) ? "text-red-600 font-medium" : "text-gray-500"}`}>
                      {p.expiry}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Showing 1-8 of 2,341</span>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 text-sm text-gray-400 bg-white border border-gray-200 rounded-lg cursor-not-allowed">Prev</button>
              <button className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded-lg">1</button>
              <button className="px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg">2</button>
              <button className="px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg">3</button>
              <span className="px-2 text-sm text-gray-400">...</span>
              <button className="px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg">293</button>
              <button className="px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
