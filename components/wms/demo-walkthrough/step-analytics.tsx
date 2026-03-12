import { MockSidebar } from "./mock-sidebar";

const kpis = [
  { value: "4.2 hrs", label: "Avg Pick to Ship", change: "down 12%", positive: true },
  { value: "99.2%", label: "Accuracy Rate", change: "up 2%", positive: true },
  { value: "0.3%", label: "Shrinkage Rate", change: "down 0.1%", positive: true },
  { value: "147", label: "Orders/Week", change: "up 18%", positive: true },
];

const barHeights = [65, 48, 72, 55, 80, 60, 45, 90, 75, 58, 82, 68, 50, 78, 85, 62, 70, 88, 54, 76];

const topProducts = [
  { rank: 1, name: "Callebaut 70%", rate: "124/wk" },
  { rank: 2, name: "La Colombe Draft", rate: "96/wk" },
  { rank: 3, name: "Oat Milk Barista", rate: "88/wk" },
  { rank: 4, name: "Castelvetrano", rate: "72/wk" },
];

const expiringItems = [
  { name: "Brie de Meaux", date: "Mar 28" },
  { name: "Prosciutto", date: "Apr 2" },
  { name: "Fresh Pasta", date: "Mar 30" },
  { name: "Mozzarella", date: "Apr 1" },
];

// The tallest bar is index 7 (height 90)
const tallestBarIndex = 7;

export function StepAnalytics({ phase = 0 }: { phase?: number }) {
  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Analytics" />
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b bg-white px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
            <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border rounded-lg hover:bg-gray-50 transition-colors">
              March 2026
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-4">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {kpis.map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`bg-white rounded-lg border shadow-sm p-4 md:p-6 ${
                  phase >= 1 && idx === 0 ? "ring-2 ring-blue-500" : ""
                }`}
              >
                <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                <p className="text-sm text-gray-500 mt-0.5">{kpi.label}</p>
                <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {kpi.change}
                </span>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-lg border shadow-sm p-4 md:p-6">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Orders Shipped (30 days)</h2>
            <div className="flex items-end gap-1.5 h-32">
              {barHeights.map((h, i) => (
                <div key={i} className="flex-1 relative flex flex-col items-center">
                  {/* Tooltip for tallest bar */}
                  {phase >= 2 && i === tallestBarIndex && (
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-900 text-white text-xs px-2.5 py-1.5 rounded-md shadow-lg z-10">
                      Mar 15: 24 orders shipped
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
                    </div>
                  )}
                  <div
                    className={`w-full rounded-t transition-colors cursor-default ${
                      phase >= 2 && i === tallestBarIndex
                        ? "bg-[#004aad]"
                        : "bg-[#004aad]/80 hover:bg-[#004aad]"
                    }`}
                    style={{ height: `${h}%` }}
                    title={`Day ${i + 1}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>Feb 22</span>
              <span>Mar 7</span>
              <span>Mar 22</span>
            </div>
          </div>

          {/* Two side-by-side cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Top Moving Products */}
            <div className="bg-white rounded-lg border shadow-sm p-4 md:p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">Top Moving Products</h2>
              <div className="space-y-3">
                {topProducts.map((p) => (
                  <div key={p.rank} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-gray-100 text-xs font-bold text-gray-500 flex items-center justify-center">
                        {p.rank}
                      </span>
                      <span className="text-sm text-gray-800">{p.name}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-500">{p.rate}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expiring This Week */}
            <div className="bg-white rounded-lg border shadow-sm p-4 md:p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-3">Expiring This Week</h2>
              <div className="space-y-3">
                {expiringItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="text-sm text-gray-800">{item.name}</span>
                    <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                      {item.date}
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
