"use client";

import { motion } from "framer-motion";

const logos = [
  { name: "Shopify", color: "#96bf48" },
  { name: "Amazon", color: "#ff9900" },
  { name: "Faire", color: "#000000" },
  { name: "WooCommerce", color: "#96588a" },
  { name: "BigCommerce", color: "#121118" },
  { name: "ShipStation", color: "#83ca45" },
  { name: "BoxNCase", color: "#004aad" },
  { name: "QuickBooks", color: "#2ca01c" },
  { name: "Klaviyo", color: "#000000" },
  { name: "Stripe", color: "#635bff" },
];

function LogoIcon({ name, color }: { name: string; color: string }) {
  return (
    <div className="flex items-center gap-2 px-6 py-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
        style={{ backgroundColor: color }}
      >
        {name.charAt(0)}
      </div>
      <span className="text-sm font-medium text-[var(--wms-text-muted)] whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export function WmsLogos() {
  return (
    <section className="py-16 bg-white border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-[var(--wms-text-muted)] mb-8">
          Works with your entire stack
        </p>
        
        <div className="relative overflow-hidden">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
          
          {/* Scrolling Container */}
          <motion.div
            className="flex"
            animate={{ x: [0, -1000] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {/* Double the logos for seamless loop */}
            {[...logos, ...logos, ...logos].map((logo, index) => (
              <LogoIcon key={`${logo.name}-${index}`} name={logo.name} color={logo.color} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
