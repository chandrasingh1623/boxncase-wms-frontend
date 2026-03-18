import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System Status | BoxNCase WMS",
  description: "Real-time status of BoxNCase WMS services.",
};

const services = [
  { name: "WMS Dashboard", status: "Operational" },
  { name: "API", status: "Operational" },
  { name: "Sync Engine", status: "Operational" },
  { name: "Webhooks", status: "Operational" },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
          System Status
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Real-time status of BoxNCase WMS services.
        </p>

        <div className="mb-8 flex items-center justify-center gap-2 rounded-lg bg-green-50 border border-green-200 px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          <span className="text-sm font-semibold text-green-800">
            All systems operational
          </span>
        </div>

        <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 overflow-hidden">
          {services.map((service) => (
            <div
              key={service.name}
              className="flex items-center justify-between px-6 py-4"
            >
              <span className="text-sm font-medium text-gray-900">
                {service.name}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                {service.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-block rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
