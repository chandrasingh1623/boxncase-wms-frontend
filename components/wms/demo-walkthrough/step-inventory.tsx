import { Thermometer } from "lucide-react";
import { MockSidebar } from "./mock-sidebar";

interface BinCell {
  id: string;
  count: number;
}

const dryBins: BinCell[] = [
  { id: "A1-1", count: 24 },
  { id: "A1-2", count: 18 },
  { id: "A1-3", count: 31 },
  { id: "A2-1", count: 42 },
  { id: "A2-2", count: 15 },
  { id: "A2-3", count: 28 },
];

const coldBins: BinCell[] = [
  { id: "B1-1", count: 12 },
  { id: "B1-2", count: 8 },
  { id: "B1-3", count: 15 },
  { id: "B2-1", count: 22 },
  { id: "B2-2", count: 6 },
  { id: "B2-3", count: 19 },
];

const frozenBins: BinCell[] = [
  { id: "C1-1", count: 44 },
];

function BinGrid({ bins, bg, accent }: { bins: BinCell[]; bg: string; accent: string }) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {bins.map((bin) => (
        <div
          key={bin.id}
          className={`${bg} ${accent} rounded p-2 text-center border border-black/5`}
        >
          <div className="text-[10px] font-medium opacity-70">{bin.id}</div>
          <div className="text-sm font-bold">{bin.count}</div>
        </div>
      ))}
    </div>
  );
}

export function StepInventory() {
  return (
    <div className="flex h-full bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
      <MockSidebar activeItem="Inventory" />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h1 className="text-2xl font-bold text-gray-900">Warehouse Map</h1>
          <span className="text-sm text-gray-500">Total: 2,341 SKUs</span>
        </div>

        <div className="px-6 space-y-5 pb-6">
          {/* Zone Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* DRY ZONE */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="bg-amber-50 px-4 py-2.5 border-b border-amber-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-amber-800">Dry Zone</span>
                  <span className="text-xs text-amber-600">867 items</span>
                </div>
              </div>
              <div className="p-3">
                <BinGrid bins={dryBins} bg="bg-amber-50/70" accent="text-amber-900" />
                <div className="mt-2.5 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                  <span className="text-[10px] text-gray-500">Aisles A1 — A2</span>
                </div>
              </div>
            </div>

            {/* COLD ZONE */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="bg-blue-50 px-4 py-2.5 border-b border-blue-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-800">Cold Zone</span>
                  <span className="text-xs text-blue-600">412 items</span>
                </div>
              </div>
              <div className="p-3">
                <BinGrid bins={coldBins} bg="bg-blue-50/70" accent="text-blue-900" />
                <div className="mt-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <span className="text-[10px] text-gray-500">Aisles B1 — B2</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-blue-600">
                    <Thermometer className="w-3 h-3" />
                    38°F
                  </div>
                </div>
              </div>
            </div>

            {/* FROZEN ZONE */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="bg-purple-50 px-4 py-2.5 border-b border-purple-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-purple-800">Frozen Zone</span>
                  <span className="text-xs text-purple-600">89 items</span>
                </div>
              </div>
              <div className="p-3">
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="bg-purple-50/70 text-purple-900 rounded p-2 text-center border border-black/5">
                    <div className="text-[10px] font-medium opacity-70">C1-1</div>
                    <div className="text-sm font-bold">44</div>
                  </div>
                  <div className="rounded p-2 border border-dashed border-gray-200"></div>
                  <div className="rounded p-2 border border-dashed border-gray-200"></div>
                </div>
                <div className="mt-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                    <span className="text-[10px] text-gray-500">Aisle C1</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-purple-600">
                    <Thermometer className="w-3 h-3" />
                    -4°F
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bin Detail */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Bin Detail: B1-2</h2>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">COLD</span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Product</div>
                  <div className="font-medium text-gray-900">Brie de Meaux</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">SKU</div>
                  <div className="font-mono text-gray-700">CH-0412</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Lot</div>
                  <div className="text-gray-700">#L2026-0312</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Expiry</div>
                  <div className="text-red-600 font-medium">Mar 28</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Qty</div>
                  <div className="text-gray-700">8 cases</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Received</div>
                  <div className="text-gray-700">Mar 15</div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
                <span className="text-xs text-gray-500">FIFO Position:</span>
                <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">1st</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
