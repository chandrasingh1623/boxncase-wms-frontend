import { MockSidebar } from "./mock-sidebar";
import { orders, statusBadgeColors, sourceBadgeColors } from "./sample-data";

const tabs = [
  { label: "All", count: null },
  { label: "Pending", count: 23 },
  { label: "Picking", count: 8 },
  { label: "Packed", count: 12 },
  { label: "Shipped", count: 4 },
];

function PriorityDot({ priority }: { priority: string }) {
  if (priority === "high")
    return <div className="w-3 h-3 rounded-full bg-red-500" title="Urgent" />;
  if (priority === "medium")
    return <div className="w-3 h-3 rounded-full bg-yellow-400" title="Today" />;
  return <div className="w-3" />;
}

export function StepOrders({ phase = 0 }: { phase?: number }) {
  const activeTab = phase >= 1 ? "Pending" : "All";

  return (
    <div className="flex max-h-[520px] min-h-[480px] bg-gray-50 overflow-hidden">
      <MockSidebar activeItem="Orders" />
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b bg-white px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Orders (47 open)</h1>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-white border rounded-lg hover:bg-gray-50 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Sync
              </button>
              <button className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white bg-[#004aad] rounded-lg hover:bg-[#003d91] transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Manual Order
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-4 border-b -mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                  tab.label === activeTab
                    ? "border-[#004aad] text-[#004aad]"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
                {tab.count !== null && (
                  <span className="ml-1.5 text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="p-4 md:p-6">
          <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[32px_100px_1fr_60px_80px_90px] gap-3 px-4 py-3 border-b bg-gray-50/80 text-xs font-medium uppercase text-gray-500">
              <span />
              <span>Order ID</span>
              <span>Customer</span>
              <span>Items</span>
              <span>Source</span>
              <span>Status</span>
            </div>
            {/* Rows */}
            {orders.map((order) => {
              const isHighlighted = phase >= 2 && order.id === "#BNC-4821";
              return (
                <div
                  key={order.id}
                  className={`grid grid-cols-[32px_100px_1fr_60px_80px_90px] gap-3 px-4 py-3 border-b last:border-b-0 items-center transition-colors ${
                    isHighlighted ? "bg-blue-50" : "hover:bg-gray-50/50"
                  }`}
                >
                  <PriorityDot priority={order.priority} />
                  <span className="text-sm font-mono font-medium text-gray-900">{order.id}</span>
                  <span className="text-sm text-gray-700">{order.customer}</span>
                  <span className="text-sm text-gray-500">{order.items}</span>
                  <span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${sourceBadgeColors[order.source]}`}>
                      {order.source}
                    </span>
                  </span>
                  <span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusBadgeColors[order.status]}`}>
                      {order.status}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom action */}
          <div className="mt-4 flex justify-end">
            <button
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#004aad] rounded-lg hover:bg-[#003d91] transition-colors ${
                phase >= 3 ? "ring-2 ring-blue-400 ring-offset-2" : ""
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Generate Pick List from Selected
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
