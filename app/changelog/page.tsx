import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog | BoxNCase WMS",
  description:
    "Stay up to date with the latest BoxNCase WMS improvements, new features, and bug fixes.",
};

const entries = [
  {
    date: "March 2026",
    title: "v2.4.0",
    items: [
      "Introduced bulk order import via CSV and Excel uploads",
      "Added real-time inventory sync with Shopify and WooCommerce",
      "Improved dashboard load times by 40%",
    ],
  },
  {
    date: "February 2026",
    title: "v2.3.0",
    items: [
      "Launched multi-warehouse support with cross-dock transfers",
      "New role-based access controls for team members",
      "Added webhook notifications for low-stock alerts",
    ],
  },
  {
    date: "January 2026",
    title: "v2.2.0",
    items: [
      "Redesigned picking and packing workflow for faster fulfillment",
      "Added barcode scanning support for mobile devices",
      "Fixed intermittent sync issues with FBA inventory feeds",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Changelog
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Stay up to date with the latest BoxNCase WMS improvements, new
          features, and bug fixes.
        </p>

        <div className="space-y-10">
          {entries.map((entry) => (
            <div key={entry.title} className="border-l-2 border-gray-200 pl-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                  {entry.date}
                </span>
                <span className="text-sm font-medium text-gray-500">
                  {entry.title}
                </span>
              </div>
              <ul className="space-y-2">
                {entry.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-gray-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400" />
                    {item}
                  </li>
                ))}
              </ul>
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
