import { MockSidebar } from "./mock-sidebar";
import { CheckCircle2, Loader2, ScanLine, Thermometer } from "lucide-react";

type LineStatus = "done" | "progress" | "pending";

interface LineItem {
  name: string;
  sku: string;
  expected: number;
  received: number;
  lot: string;
  expiry: string;
  bin: string;
  zone: string;
  status: LineStatus;
}

const baseLineItems: LineItem[] = [
  { name: "Brie de Meaux 8oz", sku: "CH-0412", expected: 24, received: 24, lot: "L0312", expiry: "Mar 28", bin: "B1-2", zone: "COLD", status: "done" },
  { name: "Comte 12mo 2kg", sku: "CH-0156", expected: 12, received: 12, lot: "L0298", expiry: "Jun 15", bin: "B1-3", zone: "COLD", status: "done" },
  { name: "Manchego 6mo", sku: "CH-0201", expected: 18, received: 6, lot: "L0315", expiry: "Aug 22", bin: "B2-1", zone: "COLD", status: "progress" },
  { name: "Parmigiano Reggiano 1kg", sku: "CH-0089", expected: 8, received: 0, lot: "--", expiry: "--", bin: "--", zone: "--", status: "pending" },
];

function StatusIcon({ status }: { status: LineStatus }) {
  switch (status) {
    case "done":
      return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    case "progress":
      return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
    case "pending":
      return <div className="w-5 h-5 rounded border-2 border-dashed border-gray-300" />;
  }
}

export function StepReceiving({ phase = 0 }: { phase?: number }) {
  const lineItems: LineItem[] = baseLineItems.map((item) => {
    if (item.sku === "CH-0089" && phase >= 2) {
      return {
        ...item,
        status: (phase >= 3 ? "done" : "progress") as LineStatus,
        received: phase >= 3 ? 8 : 4,
        lot: "L0320",
        expiry: "Sep 2026",
        bin: "B2-3",
        zone: "COLD",
      };
    }
    return item;
  });

  const totalExpected = 62;
  const totalReceived = phase >= 3 ? 46 : phase >= 2 ? 46 : 42;
  const progressPercent = Math.round((totalReceived / totalExpected) * 100);

  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Receiving" />

      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Receiving -- PO #PO-2026-0089</h1>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
              In Progress
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-6">Vendor: Murray&apos;s Cheese</p>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Receiving Progress</span>
            <span className="text-sm font-bold text-gray-900">{totalReceived}/{totalExpected} units</span>
          </div>
          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">{progressPercent}% complete</p>
        </div>

        {/* Scan Input */}
        <div className="mb-5 relative">
          <ScanLine className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Scan barcode or enter SKU..."
            value={phase >= 1 ? "CH-0089" : ""}
            readOnly
            className={`w-full pl-12 pr-4 py-3.5 text-sm bg-white border-2 border-gray-200 rounded-xl font-mono placeholder:font-sans placeholder:text-gray-400 transition-all duration-300 ${
              phase >= 1 ? "ring-2 ring-blue-500 border-blue-500" : ""
            }`}
          />
        </div>

        {/* Line Items Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-5">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50">
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5 w-10" />
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Product</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">SKU</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-center px-4 py-2.5">Qty</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Lot</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Expiry</th>
                <th className="text-xs font-medium uppercase text-gray-500 text-left px-4 py-2.5">Destination</th>
              </tr>
            </thead>
            <tbody>
              {lineItems.map((item) => {
                const isPending = item.status === "pending";
                const isProgress = item.status === "progress";
                const isDone = item.status === "done";
                const isParmigianoActive = item.sku === "CH-0089" && phase >= 2;

                return (
                  <tr
                    key={item.sku}
                    className={`border-b border-gray-100 last:border-0 transition-all duration-300 ${
                      isParmigianoActive && isProgress
                        ? "bg-blue-50/50"
                        : isPending
                        ? "opacity-50"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-2.5">
                      <StatusIcon status={item.status} />
                    </td>
                    <td className={`text-sm px-4 py-2.5 ${isDone ? "font-medium text-gray-900" : isProgress ? "font-medium text-blue-900" : "text-gray-500"}`}>
                      {item.name}
                    </td>
                    <td className="text-sm text-gray-500 font-mono px-4 py-2.5">{item.sku}</td>
                    <td className="text-sm text-center px-4 py-2.5">
                      <span className={`font-medium ${isDone ? "text-green-600" : isProgress ? "text-blue-600" : "text-gray-400"}`}>
                        {item.received}
                      </span>
                      <span className="text-gray-400">/{item.expected}</span>
                    </td>
                    <td className="text-sm text-gray-500 px-4 py-2.5">
                      {item.lot !== "--" ? (
                        <span className="font-mono">{item.lot}</span>
                      ) : (
                        <span className="text-gray-300">--</span>
                      )}
                    </td>
                    <td className="text-sm text-gray-500 px-4 py-2.5">
                      {item.expiry !== "--" ? item.expiry : <span className="text-gray-300">--</span>}
                    </td>
                    <td className="text-sm px-4 py-2.5">
                      {item.bin !== "--" ? (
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
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Row: Temperature + Complete */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
            <Thermometer className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">36 F</span>
            <CheckCircle2 className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex-1" />
          <button className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap">
            Complete Receiving
          </button>
        </div>
      </div>
    </div>
  );
}
