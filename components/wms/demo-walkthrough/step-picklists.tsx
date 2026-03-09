import { MockSidebar } from "./mock-sidebar";

const dryItems = [
  { checked: false, name: "Callebaut 70% Dark 5kg", bin: "A1-2", qty: 3, orders: "#4821, #4819" },
  { checked: false, name: "Manuka Honey 500g", bin: "A2-1", qty: 2, orders: "#4821" },
  { checked: false, name: "Castelvetrano Olives 1kg", bin: "A2-3", qty: 5, orders: "#4817, #4819" },
];

const coldItems = [
  { checked: false, name: "Brie de Meaux 8oz", bin: "B1-2", qty: 8, orders: "#4821, #4817" },
  { checked: false, name: "Isigny Butter 250g", bin: "B2-1", qty: 4, orders: "#4819" },
  { checked: false, name: "Fresh Tagliatelle 500g", bin: "B2-3", qty: 6, orders: "#4817" },
  { checked: true, name: "Prosciutto di Parma", bin: "B1-1", qty: 2, orders: "#4821" },
];

const frozenItems = [
  { checked: false, name: "Hors d'oeuvres Sampler", bin: "C1-1", qty: 3, orders: "#4819" },
];

const zones = [
  { label: "DRY ZONE", color: "bg-amber-100 text-amber-800", items: dryItems },
  { label: "COLD ZONE", color: "bg-blue-100 text-blue-800", items: coldItems },
  { label: "FROZEN ZONE", color: "bg-purple-100 text-purple-800", items: frozenItems },
];

const totalCount = 8;

function CheckIcon() {
  return (
    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

function CheckedBox() {
  return (
    <div className="w-5 h-5 rounded bg-green-500 flex items-center justify-center">
      <CheckIcon />
    </div>
  );
}

function UncheckedBox() {
  return <div className="w-5 h-5 rounded border-2 border-gray-300" />;
}

function isItemChecked(
  zoneName: string,
  itemName: string,
  baseChecked: boolean,
  phase: number
): boolean {
  if (baseChecked) return true;
  if (phase >= 1 && zoneName === "DRY ZONE" && itemName === "Callebaut 70% Dark 5kg") return true;
  if (phase >= 2 && zoneName === "DRY ZONE" && itemName === "Manuka Honey 500g") return true;
  return false;
}

export function StepPicklists({ phase = 0 }: { phase?: number }) {
  const pickedCount = phase >= 3 ? 3 : 1;

  return (
    <div className="flex min-h-[500px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Orders" />
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b bg-white px-4 md:px-6 py-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Pick List #PL-0047</h1>
              <p className="text-sm text-gray-500 mt-0.5">5 orders - 23 items</p>
              <p className="text-sm text-gray-500">Assigned to: Maria L.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Active
            </span>
          </div>
          {/* Route indicator */}
          <div className="mt-3 inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm px-3 py-1.5 rounded-md">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A2 2 0 013 15.382V5.618a2 2 0 011.106-1.789L9 1m0 19l6-3m-6 3V1m6 16l4.553 2.276A2 2 0 0021 17.382V7.618a2 2 0 00-.894-1.789L15 3m0 14V3m0 0L9 1" />
            </svg>
            Route: DRY then COLD then FROZEN (optimized)
          </div>
        </div>

        {/* Pick items by zone */}
        <div className="p-4 md:p-6 space-y-4">
          {zones.map((zone) => (
            <div key={zone.label} className="bg-white rounded-lg border shadow-sm overflow-hidden">
              {/* Zone header */}
              <div className="px-4 py-3 border-b bg-gray-50/50 flex items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${zone.color}`}>
                  {zone.label}
                </span>
                <span className="text-xs text-gray-400">{zone.items.length} items</span>
              </div>
              {/* Table header */}
              <div className="grid grid-cols-[40px_1fr_80px_70px_120px] gap-2 px-4 py-2 border-b text-xs font-medium uppercase text-gray-500">
                <span />
                <span>Product</span>
                <span>Bin</span>
                <span>Qty</span>
                <span>Orders</span>
              </div>
              {/* Items */}
              {zone.items.map((item, idx) => {
                const checked = isItemChecked(zone.label, item.name, item.checked, phase);
                return (
                  <div
                    key={idx}
                    className={`grid grid-cols-[40px_1fr_80px_70px_120px] gap-2 px-4 py-3 border-b last:border-b-0 items-center text-sm ${
                      checked ? "bg-green-50/50" : ""
                    }`}
                  >
                    <span className="flex items-center">
                      {checked ? <CheckedBox /> : <UncheckedBox />}
                    </span>
                    <span className={`font-medium ${checked ? "text-gray-400 line-through" : "text-gray-900"}`}>
                      {item.name}
                    </span>
                    <span className="text-gray-500 font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded w-fit">
                      {item.bin}
                    </span>
                    <span className="text-gray-700 font-medium">{item.qty}</span>
                    <span className="text-gray-400 text-xs">{item.orders}</span>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Progress */}
          <div className="bg-white rounded-lg border shadow-sm p-4 md:p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm text-gray-500">{pickedCount}/{totalCount} lines picked</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#499c70] rounded-full transition-all"
                style={{ width: `${(pickedCount / totalCount) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">Estimated time: 12 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
