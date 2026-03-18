import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About BoxNCase",
  description:
    "BoxNCase is a marketplace and technology platform connecting specialty food brands with buyers nationwide.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          About BoxNCase
        </h1>

        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          BoxNCase is a marketplace and technology platform purpose-built for
          specialty food brands. We were founded to solve the distribution gap
          that artisan food producers face when trying to reach retailers,
          restaurants, and foodservice buyers across the country. Our platform
          streamlines discovery, ordering, and fulfillment so that emerging
          brands can compete on a level playing field.
        </p>

        <div className="bg-gray-50 rounded-xl p-8 mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            To empower every specialty food brand with the tools, reach, and
            infrastructure they need to grow — making exceptional products
            accessible to buyers everywhere.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-3xl font-bold text-[#004aad]">13,000+</p>
            <p className="text-sm text-gray-500 mt-1">Active Buyers</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-3xl font-bold text-[#004aad]">50</p>
            <p className="text-sm text-gray-500 mt-1">States Served</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-3xl font-bold text-[#004aad]">$40M+</p>
            <p className="text-sm text-gray-500 mt-1">Gross Merchandise Value</p>
          </div>
        </div>

        <Link
          href="/"
          className="text-[#004aad] font-medium hover:underline"
        >
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
