import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the BoxNCase team. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center">
          <img
            src="/logo.png"
            alt="BoxNCase WMS"
            className="h-10 mx-auto mb-8"
          />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 mb-12">
            Have a question or want to learn more? We&#39;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Contact Form */}
          <div>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004aad]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004aad]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="How can we help?"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004aad]"
                />
              </div>
              <button
                type="button"
                className="w-full bg-[#004aad] text-white font-medium py-2.5 rounded-lg hover:bg-[#003a8c] transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                Email
              </h2>
              <p className="text-gray-600">hello@boxncase.com</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                Address
              </h2>
              <p className="text-gray-600">
                BoxNCase, Inc.
                <br />
                New York, NY
                <br />
                United States
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                Hours
              </h2>
              <p className="text-gray-600">
                Monday &ndash; Friday, 9 AM &ndash; 6 PM ET
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="text-[#004aad] font-medium hover:underline"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
