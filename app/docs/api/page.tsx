import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Documentation | BoxNCase WMS",
  description:
    "Build custom integrations with the BoxNCase WMS REST API.",
};

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <img
          src="/logo.png"
          alt="BoxNCase WMS"
          className="h-10 mx-auto mb-8"
        />
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-4">
          API Documentation
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Build custom integrations with the BoxNCase WMS REST API.
        </p>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 border-b border-gray-200">
            <span className="inline-block rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">
              GET
            </span>
            <span className="text-sm font-mono text-gray-700">
              /api/v1/products
            </span>
          </div>
          <div className="bg-gray-950 p-6 font-mono text-sm leading-relaxed text-gray-300 overflow-x-auto">
            <pre>{`curl -X GET https://api.boxncase.com/api/v1/products \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"

# Response
{
  "data": [
    {
      "id": "prod_8xKz2m",
      "sku": "BNC-001",
      "name": "Organic Maple Syrup 12oz",
      "quantity_on_hand": 340,
      "warehouse": "WH-EAST-01"
    }
  ],
  "meta": {
    "page": 1,
    "per_page": 25,
    "total": 128
  }
}`}</pre>
          </div>
        </div>

        <div className="mt-8 rounded-lg bg-amber-50 border border-amber-200 px-5 py-4">
          <p className="text-sm text-amber-900">
            <span className="font-semibold">Authentication required.</span> All
            API requests must include a valid API key in the{" "}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-mono">
              Authorization
            </code>{" "}
            header. You can generate API keys from your{" "}
            <span className="font-medium">Account Settings</span> page.
          </p>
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
