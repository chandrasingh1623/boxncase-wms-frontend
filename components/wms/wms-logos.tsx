"use client";

import { motion } from "framer-motion";

// All logos rendered as clean text wordmarks in brand colors/weights
// to avoid distorted SVG paths. Brands with iconic marks get those too.

const logos = [
  {
    name: "Shopify",
    render: () => (
      <svg viewBox="0 0 110 32" className="h-7 w-auto">
        <text fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="24" y="24" fill="#95BF47">shopify</text>
      </svg>
    ),
  },
  {
    name: "BoxNCase",
    render: () => (
      <div className="flex items-center gap-1.5">
        <img src="/powered-by-icon.png" alt="" className="h-7 w-7" />
        <span className="text-lg font-bold text-[#004aad]">Box</span>
        <span className="text-lg font-bold text-[#3B8C5C]">N</span>
        <span className="text-lg font-bold text-[#004aad]">Case</span>
      </div>
    ),
  },
  {
    name: "QuickBooks",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <circle cx="12" cy="12" r="12" fill="#2CA01C"/>
          <rect x="8" y="7" width="2" height="10" rx="1" fill="white"/>
          <rect x="14" y="7" width="2" height="10" rx="1" fill="white"/>
        </svg>
        <span className="text-sm font-semibold text-[#393A3D]">QuickBooks</span>
      </div>
    ),
  },
  {
    name: "Xero",
    render: () => (
      <svg viewBox="0 0 60 28" className="h-7 w-auto">
        <text fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="24" y="23" fill="#13B5EA">xero</text>
      </svg>
    ),
  },
  {
    name: "ShipStation",
    render: () => (
      <div className="flex items-center gap-0.5">
        <span className="text-sm font-bold text-[#83CA45]">Ship</span>
        <span className="text-sm font-bold text-[#394959]">Station</span>
      </div>
    ),
  },
  {
    name: "EasyPost",
    render: () => (
      <span className="text-sm font-bold text-[#2B75B4]">EasyPost</span>
    ),
  },
  {
    name: "USPS",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 28 28" className="h-6 w-6">
          <rect width="28" height="28" rx="4" fill="#004B87"/>
          <path d="M4 10h20v2H4z" fill="#fff"/>
          <path d="M4 16h20v2H4z" fill="#D22630"/>
        </svg>
        <span className="text-sm font-extrabold text-[#004B87]">USPS</span>
      </div>
    ),
  },
  {
    name: "UPS",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 28" className="h-7 w-auto">
          <path d="M12 0C5.4 0 0 4.5 0 10v8c0 5.5 5.4 10 12 10s12-4.5 12-10v-8C24 4.5 18.6 0 12 0z" fill="#351C15"/>
          <path d="M12 2C6.5 2 2 5.8 2 10.5v7C2 22.2 6.5 26 12 26s10-3.8 10-8.5v-7C22 5.8 17.5 2 12 2z" fill="#FFB500"/>
          <path d="M12 4.5c-4.4 0-8 3-8 6.7v5.6c0 3.7 3.6 6.7 8 6.7s8-3 8-6.7v-5.6c0-3.7-3.6-6.7-8-6.7z" fill="#351C15"/>
        </svg>
        <span className="text-sm font-extrabold text-[#351C15]">UPS</span>
      </div>
    ),
  },
  {
    name: "FedEx",
    render: () => (
      <div className="flex items-center">
        <span className="text-base font-extrabold text-[#4D148C]">Fed</span>
        <span className="text-base font-extrabold text-[#FF6600]">Ex</span>
      </div>
    ),
  },
  {
    name: "Square",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <rect width="24" height="24" rx="5" fill="#000"/>
          <rect x="7" y="7" width="10" height="10" rx="1.5" fill="white"/>
        </svg>
        <span className="text-sm font-semibold text-gray-900">Square</span>
      </div>
    ),
  },
  {
    name: "Faire",
    render: () => (
      <svg viewBox="0 0 70 28" className="h-7 w-auto">
        <text fontFamily="Georgia, 'Times New Roman', serif" fontWeight="400" fontSize="26" y="23" fill="#000" letterSpacing="-1">faire</text>
      </svg>
    ),
  },
  {
    name: "Amazon",
    render: () => (
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 100 30" className="h-6 w-auto">
          <text fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="22" y="20" fill="#232F3E" letterSpacing="-0.5">amazon</text>
          <path d="M20 25c15-5 40-7 60-2" stroke="#FF9900" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
    ),
  },
  {
    name: "WooCommerce",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M3 2a3 3 0 00-3 3v10a3 3 0 003 3h5l4 5 4-5h5a3 3 0 003-3V5a3 3 0 00-3-3H3z" fill="#7F54B3"/>
          <circle cx="7" cy="10" r="2" fill="white"/>
          <circle cx="12" cy="10" r="2" fill="white"/>
          <circle cx="17" cy="10" r="2" fill="white"/>
        </svg>
        <span className="text-xs font-bold text-[#7F54B3]">WooCommerce</span>
      </div>
    ),
  },
  {
    name: "Stripe",
    render: () => (
      <svg viewBox="0 0 60 25" className="h-7 w-auto">
        <text fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="22" y="20" fill="#635BFF">stripe</text>
      </svg>
    ),
  },
  {
    name: "Google Sheets",
    render: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" fill="#0F9D58"/>
          <path d="M14 2v6h6" fill="#87CEAC"/>
          <rect x="7" y="12" width="10" height="1.5" rx=".5" fill="white"/>
          <rect x="7" y="15" width="10" height="1.5" rx=".5" fill="white"/>
          <rect x="11.5" y="12" width="1.5" height="4.5" rx=".5" fill="white"/>
        </svg>
        <span className="text-xs font-medium text-gray-600">Sheets</span>
      </div>
    ),
  },
  {
    name: "Zapier",
    render: () => (
      <svg viewBox="0 0 70 24" className="h-6 w-auto">
        <text fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="20" y="19" fill="#FF4A00">zapier</text>
      </svg>
    ),
  },
];

function LogoItem({ render: Render }: { render: () => React.ReactNode }) {
  return (
    <div className="flex items-center justify-center px-8 py-3 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-300 flex-shrink-0">
      <Render />
    </div>
  );
}

export function WmsLogos() {
  const firstRow = logos.slice(0, 8);
  const secondRow = logos.slice(8);

  return (
    <section className="py-16 bg-white border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-[var(--wms-text-muted)] mb-10">
          Works with your entire stack
        </p>

        {/* Row 1 */}
        <div className="relative overflow-hidden mb-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
          <motion.div
            className="flex"
            animate={{ x: [0, -1400] }}
            transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
          >
            {[...firstRow, ...firstRow, ...firstRow].map((logo, i) => (
              <LogoItem key={`r1-${i}`} render={logo.render} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
          <motion.div
            className="flex"
            animate={{ x: [-1400, 0] }}
            transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
          >
            {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map((logo, i) => (
              <LogoItem key={`r2-${i}`} render={logo.render} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
