import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "BoxNCase Privacy Policy — how we collect, use, and protect your data.",
};

const sections = [
  {
    heading: "Information We Collect",
    body: "We collect information you provide directly, such as your name, email address, business details, and payment information when you create an account or place an order. We also automatically collect certain technical data, including IP addresses, browser type, and usage patterns, to improve our platform and services.",
  },
  {
    heading: "How We Use It",
    body: "Your information is used to operate and improve the BoxNCase platform, process transactions, communicate with you about orders and updates, and personalize your experience. We may also use aggregated, anonymized data for analytics and business planning purposes.",
  },
  {
    heading: "Data Sharing",
    body: "We do not sell your personal information. We may share data with trusted service providers who help us operate our platform (such as payment processors and shipping partners), and we may disclose information when required by law or to protect the rights and safety of our users and platform.",
  },
  {
    heading: "Your Rights",
    body: "You have the right to access, correct, or delete your personal data at any time. You may also opt out of marketing communications and request a copy of the information we hold about you. To exercise any of these rights, please contact us at hello@boxncase.com.",
  },
  {
    heading: "Contact",
    body: "If you have questions or concerns about this Privacy Policy, please reach out to us at hello@boxncase.com or write to BoxNCase, Inc., New York, NY, United States.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center">
          <img
            src="/logo.png"
            alt="BoxNCase WMS"
            className="h-10 mx-auto mb-8"
          />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mb-12">
            Effective date: January 1, 2026
          </p>
        </div>

        <div className="space-y-10 text-left mb-12">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {section.heading}
              </h2>
              <p className="text-gray-600 leading-relaxed">{section.body}</p>
            </div>
          ))}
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
