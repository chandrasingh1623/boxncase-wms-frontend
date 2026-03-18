import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at BoxNCase",
  description:
    "Join us in building the future of specialty food distribution.",
};

const positions = [
  {
    title: "Full-Stack Engineer",
    location: "Remote",
    department: "Engineering",
  },
  {
    title: "Product Designer",
    location: "Remote",
    department: "Design",
  },
  {
    title: "Operations Manager",
    location: "New York",
    department: "Operations",
  },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Careers at BoxNCase
        </h1>
        <p className="text-lg text-gray-600 mb-12">
          Join us in building the future of specialty food distribution.
        </p>

        <div className="space-y-4 text-left mb-12">
          {positions.map((pos) => (
            <div
              key={pos.title}
              className="border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {pos.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {pos.department} &middot; {pos.location}
                </p>
              </div>
              <Link
                href="#"
                className="text-[#004aad] font-medium hover:underline whitespace-nowrap"
              >
                Apply &rarr;
              </Link>
            </div>
          ))}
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
