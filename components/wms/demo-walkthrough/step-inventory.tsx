import { MockSidebar } from "./mock-sidebar";
import { Thermometer, MapPin } from "lucide-react";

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

const zones = [
  {
    name: "DRY",
    label: "Dry Zone",
    temp: "65-75 F",
    items: 867,
    aisles: "A1 -- A2",
    color: "amber",
    bins: dryBins,
  },
  {
    name: "COLD",
    label: "Cold Zone",
    temp: "34-38 F",
    items: 412,
    aisles: "B1 -- B2",
    color: "blue",
    bins: coldBins,
  },
  {
    name: "FROZEN",
    label: "Frozen Zone",
    temp: "-5-0 F",
    items: 89,
    aisles: "C1",
    color: "purple",
    bins: frozenBins,
  },
];

const zoneStyles: Record<string, {
  headerBg: string;
  headerBorder: string;
  headerText: string;
  headerCount: string;
  binFull: string;
  dotColor: string;
  tempText: string;
}> = {
  amber: {
    headerBg: "bg-amber-50",
    headerBorder: "border-amber-100",
    headerText: "text-amber-800",
    headerCount: "text-amber-600",
    binFull: "bg-amber-50/70 text-amber-900",
    dotColor: "bg-amber-400",
    tempText: "text-amber-600",
  },
  blue: {
    headerBg: "bg-blue-50",
    headerBorder: "border-blue-100",
    headerText: "text-blue-800",
    headerCount: "text-blue-600",
    binFull: "bg-blue-50/70 text-blue-900",
    dotColor: "bg-blue-400",
    tempText: "text-blue-600",
  },
  purple: {
    headerBg: "bg-purple-50",
    headerBorder: "border-purple-100",
    headerText: "text-purple-800",
    headerCount: "text-purple-600",
    binFull: "bg-purple-50/70 text-purple-900",
    dotColor: "bg-purple-400",
    tempText: "text-purple-600",
  },
};

const binDetail = {
  bin: "B1-2",
  zone: "COLD",
  contents: "Brie de Meaux",
  sku: "CH-0412",
  qty: "8 cases",
  lot: "#L2026-0312",
  expiry: "Mar 28",
  received: "Mar 15",
};

const movementHistory = [
  { date: "Mar 15", action: "Received 24 cases" },
  { date: "Mar 20", action: "Picked 16 cases" },
];

export function StepInventory({ phase = 0 }: { phase?: number }) {
  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Inventory" />

      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Warehouse Map</h1>
          <span className="text-sm text-gray-500">Total: 2,341 SKUs</span>
        </div>

        {/* Zone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {zones.map((zone) => {
            const s = zoneStyles[zone.color];
            const maxBins = 6;
            const emptySlots = maxBins - zone.bins.length;

            return (
              <div key={zone.name} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className={`${s.headerBg} px-4 py-2.5 border-b ${s.headerBorder}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold uppercase tracking-wide ${s.headerText}`}>{zone.label}</span>
                    <span className={`text-xs ${s.headerCount}`}>{zone.items} items</span>
                  </div>
                </div>
                <div className="p-3">
                  <div className="grid grid-cols-3 gap-1.5">
                    {zone.bins.map((bin) => {
                      const isHighlighted = phase >= 1 && bin.id === "B1-2";
                      return (
                        <div
                          key={bin.id}
                          className={`rounded p-2 text-center border border-black/5 transition-all duration-300 ${
                            isHighlighted
                              ? "ring-2 ring-blue-500 scale-110 bg-blue-200 text-blue-900 font-bold z-10 relative"
                              : `${s.binFull}`
                          }`}
                        >
                          <div className="text-[10px] font-medium opacity-70">{bin.id}</div>
                          <div className="text-sm font-bold">{bin.count}</div>
                        </div>
                      );
                    })}
                    {Array.from({ length: emptySlots }).map((_, i) => (
                      <div key={`empty-${i}`} className="rounded p-2 border border-dashed border-gray-200" />
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${s.dotColor}`} />
                      <span className="text-[10px] text-gray-500">Aisles {zone.aisles}</span>
                    </div>
                    <div className={`flex items-center gap-1 text-[10px] ${s.tempText}`}>
                      <Thermometer className="w-3 h-3" />
                      {zone.temp}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bin Detail Panel */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-semibold text-gray-900">
                {phase >= 1 ? `Bin Detail: ${binDetail.bin}` : "Bin Detail"}
              </h2>
            </div>
            {phase >= 1 && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">COLD</span>
            )}
          </div>
          <div className="p-4">
            {phase >= 1 ? (
              <div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Product</div>
                    <div className="font-medium text-gray-900">{binDetail.contents}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">SKU</div>
                    <div className="font-mono text-gray-700">{binDetail.sku}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Lot</div>
                    <div className="text-gray-700">{binDetail.lot}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Expiry</div>
                    <div className="text-red-600 font-medium">{binDetail.expiry}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Qty</div>
                    <div className="text-gray-700">{binDetail.qty}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Received</div>
                    <div className="text-gray-700">{binDetail.received}</div>
                  </div>
                </div>

                {/* Movement History - Phase 2 */}
                {phase >= 2 && (
                  <div className="border-t border-gray-100 pt-4 mt-4">
                    <h3 className="text-xs font-semibold uppercase text-gray-500 mb-3">Movement History</h3>
                    <div className="space-y-3">
                      {movementHistory.map((entry, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-0.5" />
                            {idx < movementHistory.length - 1 && (
                              <div className="w-px h-5 bg-gray-200 mt-1" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm text-gray-900">{entry.action}</p>
                            <p className="text-xs text-gray-500">{entry.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-400">Select a bin to view details</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
