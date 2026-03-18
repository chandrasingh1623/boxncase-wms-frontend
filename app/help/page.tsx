import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Center | BoxNCase WMS",
  description:
    "Find answers to common questions, tutorials, and guides for BoxNCase WMS.",
};

const categories = [
  {
    title: "Getting Started",
    description:
      "Learn the basics of BoxNCase WMS, from setting up your first warehouse to configuring user accounts and preferences.",
  },
  {
    title: "Inventory Management",
    description:
      "Understand how to track stock levels, manage SKUs, set reorder points, and perform cycle counts across locations.",
  },
  {
    title: "Orders & Shipping",
    description:
      "Master order fulfillment workflows, pick-and-pack processes, carrier integrations, and shipping label generation.",
  },
  {
    title: "Integrations",
    description:
      "Connect BoxNCase WMS with your ecommerce platforms, accounting software, and third-party logistics providers.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Help Center
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Find answers to common questions, tutorials, and guides for BoxNCase
          WMS.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                {cat.title}
              </h2>
              <p className="text-sm text-gray-600 mb-4">{cat.description}</p>
              <Link
                href="#"
                className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
              >
                Browse articles &rarr;
              </Link>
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
