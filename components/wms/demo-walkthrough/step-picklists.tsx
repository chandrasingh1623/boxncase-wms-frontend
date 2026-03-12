import { MockSidebar } from "./mock-sidebar";

const dryItems = [
  { checked: false, name: "Callebaut 70% Dark 5kg", bin: "A1-2", qty: 3, orders: "#4821, #4819" },
  { checked: false, name: "Manuka Honey 500g", bin: "A2-1", qty: 2, orders: "#4821" },
  { checked: false, name: "Castelvetrano Olives 1kg", bin: "A2-3", qty: 5, orders: "#4817, #4819" },
];

const coldItems = [
  { checked: false, name: "Brie de Meaux 8oz", bin: "B1-2", qty: 8, orders: "#4821, #4817" },
  { checked: false, name: "Isigny Butter 250g", bin: "B2-1", qty: 4, orders: "#4819" },
  { checked: true, name: "Prosciutto di Parma", bin: "B1-1", qty: 2, orders: "#4821" },
];

const frozenItems = [
  { checked: false, name: "Hors d'oeuvres Sampler", bin: "C1-1", qty: 3, orders: "#4819" },
];

const zones = [
  { label: "DRY", color: "bg-amber-100 text-amber-800", items: dryItems },
  { label: "COLD", color: "bg-blue-100 text-blue-800", items: coldItems },
  { label: "FROZEN", color: "bg-purple-100 text-purple-800", items: frozenItems },
];

const totalCount = 7;

function CheckIcon() {
  return (
    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

function isItemChecked(zoneName: string, itemName: string, baseChecked: boolean, phase: number): boolean {
  if (baseChecked) return true;
  if (phase >= 1 && zoneName === "DRY" && itemName === "Callebaut 70% Dark 5kg") return true;
  if (phase >= 2 && zoneName === "DRY" && itemName === "Manuka Honey 500g") return true;
  return false;
}

export function StepPicklists({ phase = 0 }: { phase?: number }) {
  const pickedCount = phase >= 3 ? 3 : phase >= 2 ? 3 : phase >= 1 ? 2 : 1;

  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Orders" />
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b bg-white px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Pick List #PL-0047</h1>
              <p className="text-xs text-gray-500">5 orders · 23 items · Maria L.</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Active
            </span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-md">
            Route: DRY → COLD → FROZEN
          </div>
        </div>

        {/* Pick items by zone */}
        <div className="p-3 space-y-2">
          {zones.map((zone) => (
            <div key={zone.label} className="bg-white rounded-lg border overflow-hidden">
              <div className="px-3 py-2 border-b bg-gray-50/50 flex items-center gap-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${zone.color}`}>
                  {zone.label}
                </span>
                <span className="text-xs text-gray-400">{zone.items.length} items</span>
              </div>
              {zone.items.map((item, idx) => {
                const checked = isItemChecked(zone.label, item.name, item.checked, phase);
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-3 py-2 border-b last:border-b-0 text-sm ${
                      checked ? "bg-green-50/50" : ""
                    }`}
                  >
                    {checked ? (
                      <div className="w-4 h-4 rounded bg-green-500 flex items-center justify-center flex-shrink-0">
                        <CheckIcon />
                      </div>
                    ) : (
                      <div className="w-4 h-4 rounded border-2 border-gray-300 flex-shrink-0" />
                    )}
                    <span className={`flex-1 text-sm ${checked ? "text-gray-400 line-through" : "text-gray-900"}`}>
                      {item.name}
                    </span>
                    <span className="text-xs text-gray-500 font-mono bg-gray-100 px-1.5 py-0.5 rounded">
                      {item.bin}
                    </span>
                    <span className="text-xs text-gray-600 w-8 text-right">{item.qty}</span>
                    <span className="text-xs text-gray-400 w-24 text-right hidden lg:block">{item.orders}</span>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Progress */}
          <div className="bg-white rounded-lg border p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-gray-700">Progress</span>
              <span className="text-xs text-gray-500">{pickedCount}/{totalCount} picked</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#499c70] rounded-full transition-all duration-500"
                style={{ width: `${(pickedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
