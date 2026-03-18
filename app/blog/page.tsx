import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | BoxNCase WMS",
  description:
    "Insights on warehouse management, specialty food logistics, and growing your brand.",
};

const posts = [
  {
    title: "5 Ways to Reduce Picking Errors in Your Warehouse",
    date: "March 15, 2026",
    excerpt:
      "Picking errors cost specialty food distributors thousands each year. Learn proven strategies to improve accuracy, from barcode verification to zone-based picking layouts.",
  },
  {
    title: "Cold Chain Compliance: What Every Food Brand Needs to Know",
    date: "February 28, 2026",
    excerpt:
      "Navigating temperature-controlled storage and shipping regulations can be complex. Here's a practical guide to staying compliant while keeping costs manageable.",
  },
  {
    title: "How BoxNCase Helped Artisan Pantry Scale to 10,000 Orders a Month",
    date: "January 12, 2026",
    excerpt:
      "When Artisan Pantry outgrew spreadsheets, they turned to BoxNCase WMS. Read how they streamlined fulfillment and cut shipping times by 60%.",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Blog
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Insights on warehouse management, specialty food logistics, and
          growing your brand.
        </p>

        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <p className="text-xs font-medium text-gray-500 mb-2">
                {post.date}
              </p>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                {post.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <Link
                href="#"
                className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
              >
                Read more &rarr;
              </Link>
            </article>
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
