"use client";

import { useState, useEffect } from "react";
import { MockSidebar } from "./mock-sidebar";
import { products, zoneBadgeColors } from "./sample-data";
import { Search } from "lucide-react";

function useTypingEffect(text: string, enabled: boolean, speed = 120) {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    if (!enabled) { setTyped(""); return; }
    setTyped("");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [enabled, text, speed]);
  return typed;
}

export function StepProducts({ phase = 0 }: { phase?: number }) {
  const isSearching = phase >= 1;
  const isFiltered = phase >= 2;
  const isSelected = phase >= 3;

  const searchText = useTypingEffect("Brie", isSearching && !isFiltered);
  const displayValue = isFiltered ? "Brie" : searchText;

  const displayProducts = isFiltered
    ? products.filter((p) => p.name.toLowerCase().includes("brie"))
    : products;

  const title = isFiltered ? "Products (1 result)" : `Products (${products.length})`;

  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Products" />

      <div className="flex-1 p-5 overflow-auto">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        </div>

        {/* Search Bar */}
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products by name or SKU..."
            value={displayValue}
            readOnly
            className={`w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-300 ${
              isSearching ? "ring-2 ring-blue-500 border-blue-500" : ""
            }`}
          />
          {isSearching && !isFiltered && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-gray-900 animate-pulse" />
          )}
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Product</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">SKU</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-right px-4 py-2.5">Qty</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Zone</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Expiry</th>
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
                    <td className="text-sm font-medium text-gray-900 px-4 py-2.5">{p.name}</td>
                    <td className="text-sm text-gray-500 px-4 py-2.5 font-mono">{p.sku}</td>
                    <td className="text-sm text-gray-700 text-right px-4 py-2.5">{p.qty}</td>
                    <td className="px-4 py-2.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${zoneBadgeColors[p.zone]}`}>
                        {p.zone}
                      </span>
                    </td>
                    <td className="text-sm text-gray-700 px-4 py-2.5">{p.expiry}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Phase 3: Detail Panel */}
        {isSelected && (
          <div className="mt-3 bg-white rounded-lg border border-gray-200 border-l-4 border-l-blue-500 p-4">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Product Detail</h3>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-500">SKU</p>
                <p className="font-mono text-gray-900">CH-0412</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Zone</p>
                <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">COLD</span>
              </div>
              <div>
                <p className="text-xs text-gray-500">Lot</p>
                <p className="font-mono text-gray-900">#L2026-0312</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Expiry</p>
                <p className="text-gray-900">Mar 28</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Qty</p>
                <p className="text-gray-900">48 cases</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Received</p>
                <p className="text-gray-900">Mar 15</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
