import { MockSidebar } from "./mock-sidebar";
import { products, zoneBadgeColors } from "./sample-data";
import { Search } from "lucide-react";

export function StepProducts({ phase = 0 }: { phase?: number }) {
  const isSearching = phase >= 1;
  const isFiltered = phase >= 2;
  const isSelected = phase >= 3;

  const displayProducts = isFiltered
    ? products.filter((p) => p.name.toLowerCase().includes("brie"))
    : products;

  const title = isFiltered ? "Products (1 result)" : `Products (${products.length})`;

  return (
    <div className="flex min-h-[500px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Products" />

      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your product catalog</p>
        </div>

        {/* Search Bar */}
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products by name or SKU..."
            value={isSearching ? "Brie" : ""}
            readOnly
            className={`w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-300 ${
              isSearching ? "ring-2 ring-blue-500 border-blue-500" : ""
            }`}
          />
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-xl border border-gray-200">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Product</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">SKU</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Qty</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Zone</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-5 py-3">Expiry</th>
              </tr>
            </thead>
            <tbody>
              {displayProducts.map((p) => {
                const isBrieRow = p.sku === "CH-0412";
                const rowHighlighted = isSelected && isBrieRow;
                return (
                  <tr
                    key={p.sku}
                    className={`border-b border-gray-50 transition-all duration-300 ${
                      rowHighlighted ? "bg-blue-50" : ""
                    }`}
                  >
                    <td className="text-sm font-medium text-gray-900 px-5 py-3">{p.name}</td>
                    <td className="text-sm text-gray-500 px-5 py-3 font-mono">{p.sku}</td>
                    <td className="text-sm text-gray-700 px-5 py-3">{p.qty}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${zoneBadgeColors[p.zone]}`}>
                        {p.zone}
                      </span>
                    </td>
                    <td className="text-sm text-gray-700 px-5 py-3">{p.expiry}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Phase 3: Detail Panel */}
        {isSelected && (
          <div className="mt-4 bg-white rounded-xl border border-gray-200 border-l-4 border-l-blue-500 p-5 transition-all duration-300">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Product Detail</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Product</p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">Brie de Meaux 8oz</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">SKU</p>
                <p className="text-sm font-mono text-gray-900 mt-0.5">CH-0412</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Zone</p>
                <p className="text-sm mt-0.5">
                  <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">COLD</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Lot</p>
                <p className="text-sm font-mono text-gray-900 mt-0.5">#L2026-0312</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Expiry</p>
                <p className="text-sm text-gray-900 mt-0.5">Mar 28</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Qty</p>
                <p className="text-sm text-gray-900 mt-0.5">48 cases</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
