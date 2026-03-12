import { CheckCircle2 } from "lucide-react";

const checklist = [
  { done: true, label: "Import products (CSV or Shopify)" },
  { done: true, label: "Configure warehouse zones" },
  { done: true, label: "Connect to BoxNCase marketplace" },
  { done: false, label: "Scan your first barcode" },
];

function LargeCheckCircle() {
  return (
    <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto">
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}>
        <path d="M5 13l4 4L19 7" />
      </svg>
    </div>
  );
}

function CheckedIcon() {
  return <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />;
}

function UncheckedIcon() {
  return <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />;
}

export function StepGetStarted({ phase = 0 }: { phase?: number }) {
  return (
    <div className="flex items-center justify-center max-h-[520px] min-h-[480px] bg-gray-50 p-6">
      <div className="text-center max-w-md w-full">
        <div className="mb-6">
          <LargeCheckCircle />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Your warehouse is ready.</h1>

        {/* Onboarding checklist */}
        <div className="bg-white rounded-lg border shadow-sm p-4 md:p-6 text-left mb-6">
          <div className="space-y-3">
            {checklist.map((item, idx) => {
              const isLastItem = idx === checklist.length - 1;
              const isDone = item.done || (phase >= 1 && isLastItem);
              return (
                <div key={item.label} className="flex items-center gap-3">
                  {isDone ? <CheckedIcon /> : <UncheckedIcon />}
                  <span
                    className={`text-sm ${
                      isDone ? "text-gray-500 line-through" : "text-gray-900 font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stat */}
        <p className="text-sm text-gray-400 mb-6">
          Average setup time: <span className="font-semibold text-gray-600">4 minutes 32 seconds</span>
        </p>

        {/* CTA Button */}
        <button
          className={`bg-[#499c70] hover:bg-[#3d8660] text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors ${
            phase >= 2 ? "animate-pulse ring-2 ring-green-400 ring-offset-2" : ""
          }`}
        >
          Get Started Free
        </button>

        {/* Powered by */}
        <div className="mt-6 flex items-center justify-center gap-1 text-xs text-gray-400">
          <span>Powered by</span>
          <img src="/powered-by-icon.png" alt="Powered by" className="h-5 w-auto" />
        </div>
      </div>
    </div>
  );
}
