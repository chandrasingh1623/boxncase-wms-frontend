const checklist = [
  { done: true, label: "Import products (CSV or Shopify)" },
  { done: true, label: "Configure warehouse zones" },
  { done: true, label: "Connect to BoxNCase marketplace" },
  { done: false, label: "Scan your first barcode" },
];

export function StepGetStarted() {
  return (
    <div className="flex items-center justify-center min-h-[500px] bg-gray-50 p-6">
      <div className="text-center max-w-md w-full">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Your warehouse is ready.</h1>

        {/* Onboarding checklist */}
        <div className="bg-white rounded-lg border shadow-sm p-4 md:p-6 text-left mb-6">
          <div className="space-y-3">
            {checklist.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="text-lg flex-shrink-0">{item.done ? "✅" : "☐"}</span>
                <span className={`text-sm ${item.done ? "text-gray-500 line-through" : "text-gray-900 font-medium"}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stat */}
        <p className="text-sm text-gray-400 mb-6">
          Average setup time: <span className="font-semibold text-gray-600">4 minutes 32 seconds</span>
        </p>

        {/* CTA Button */}
        <button className="bg-[#499c70] hover:bg-[#3d8660] text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
          Get Started Free →
        </button>

        {/* Powered by */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
          <span>Powered by</span>
          <img src="/powered-by-icon.png" alt="Powered by" className="h-5 w-auto" />
        </div>
      </div>
    </div>
  );
}
