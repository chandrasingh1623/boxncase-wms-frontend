import { Camera, CheckCircle2, Thermometer } from "lucide-react";
import { MockSidebar } from "./mock-sidebar";

const lineItems = [
  {
    status: "done",
    icon: "\u2705",
    name: "Brie de Meaux 8oz",
    sku: "CH-0412",
    received: 24,
    expected: 24,
    lot: "L0312",
    expiry: "Mar 28",
    bin: "B1-2",
    zone: "COLD",
  },
  {
    status: "done",
    icon: "\u2705",
    name: "Comt\u00e9 12mo 2kg",
    sku: "CH-0156",
    received: 12,
    expected: 12,
    lot: "L0298",
    expiry: "Jun 15",
    bin: "B1-3",
    zone: "COLD",
  },
  {
    status: "progress",
    icon: "\uD83D\uDD04",
    name: "Manchego 6mo",
    sku: "CH-0201",
    received: 6,
    expected: 18,
    lot: "L0315",
    expiry: "Aug 22",
    bin: "B2-1",
    zone: "COLD",
  },
  {
    status: "pending",
    icon: "\u2B1C",
    name: "Parmigiano 24mo 1kg",
    sku: "CH-0089",
    received: 0,
    expected: 8,
    lot: null,
    expiry: null,
    bin: null,
    zone: null,
  },
];

const totalReceived = 42;
const totalExpected = 62;
const progressPct = Math.round((totalReceived / totalExpected) * 100);

export function StepReceiving() {
  return (
    <div className="flex h-full bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
      <MockSidebar activeItem="Receiving" />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Receiving — PO #PO-2026-0089</h1>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
              In Progress
            </span>
          </div>
        </div>
        <div className="px-6 pb-4">
          <span className="text-sm text-gray-500">Vendor: Murray&apos;s Cheese</span>
        </div>

        <div className="px-6 space-y-4 pb-6">
          {/* Scan Input */}
          <div className="relative">
            <Camera className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Scan barcode or enter SKU..."
              className="w-full pl-12 pr-4 py-3.5 text-sm bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400"
              readOnly
            />
          </div>

          {/* Line Items */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50">
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5 w-8"></th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Product</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">SKU</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-center px-4 py-2.5">Qty</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Lot</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Expiry</th>
                  <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Destination</th>
                </tr>
              </thead>
              <tbody>
                {lineItems.map((item) => (
                  <tr
                    key={item.sku}
                    className={`border-b border-gray-100 last:border-0 ${
                      item.status === "progress" ? "bg-blue-50/30" : ""
                    } ${item.status === "pending" ? "opacity-50" : ""}`}
                  >
                    <td className="px-4 py-2.5 text-base">{item.icon}</td>
                    <td className="text-sm font-medium text-gray-900 px-4 py-2.5">{item.name}</td>
                    <td className="text-sm text-gray-500 font-mono px-4 py-2.5">{item.sku}</td>
                    <td className="text-sm text-center px-4 py-2.5">
                      <span
                        className={`font-medium ${
                          item.received === item.expected
                            ? "text-green-600"
                            : item.received > 0
                            ? "text-blue-600"
                            : "text-gray-400"
                        }`}
                      >
                        {item.received}/{item.expected}
                      </span>
                    </td>
                    <td className="text-sm text-gray-500 px-4 py-2.5">
                      {item.lot || <span className="text-gray-300">&mdash;</span>}
                    </td>
                    <td className="text-sm text-gray-500 px-4 py-2.5">
                      {item.expiry || <span className="text-gray-300">&mdash;</span>}
                    </td>
                    <td className="text-sm px-4 py-2.5">
                      {item.bin ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="font-medium text-gray-700">{item.bin}</span>
                          <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                            {item.zone}
                          </span>
                        </span>
                      ) : (
                        <span className="text-gray-400 italic text-xs">Pending scan</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Progress + Actions */}
          <div className="flex items-center gap-6">
            {/* Progress Bar */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-700">
                  {totalReceived}/{totalExpected} items received
                </span>
                <span className="text-sm text-gray-500">{progressPct}%</span>
              </div>
              <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                ></div>
              </div>
            </div>

            {/* Temperature */}
            <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
              <Thermometer className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">36°F</span>
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            </div>

            {/* Complete Button */}
            <button className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap">
              Complete Receiving
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
