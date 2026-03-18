import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "BoxNCase Terms of Service — the rules governing use of our platform.",
};

const sections = [
  {
    heading: "Acceptance of Terms",
    body: "By accessing or using the BoxNCase platform, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services. These terms apply to all users, including buyers, sellers, and visitors.",
  },
  {
    heading: "Use of Service",
    body: "You agree to use BoxNCase only for lawful purposes and in accordance with these terms. You may not use the platform to transmit harmful content, interfere with other users, or engage in any activity that disrupts the proper functioning of our services.",
  },
  {
    heading: "User Accounts",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You must provide accurate and complete information when creating an account and promptly update it as needed. BoxNCase reserves the right to suspend or terminate accounts that violate these terms.",
  },
  {
    heading: "Intellectual Property",
    body: "All content, trademarks, and materials on the BoxNCase platform are the property of BoxNCase, Inc. or its licensors. You may not reproduce, distribute, or create derivative works from any content on the platform without prior written consent.",
  },
  {
    heading: "Limitation of Liability",
    body: "BoxNCase is provided on an \"as is\" and \"as available\" basis. To the fullest extent permitted by law, BoxNCase shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform, including lost profits, data loss, or business interruption.",
  },
  {
    heading: "Changes to Terms",
    body: "We may update these Terms of Service from time to time. When we make material changes, we will notify you by updating the effective date at the top of this page and, where appropriate, through email or in-app notifications. Your continued use of the platform after changes take effect constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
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
            Terms of Service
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
