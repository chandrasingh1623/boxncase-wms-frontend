"use client";

import { motion } from "framer-motion";
import { RefreshCw, ClipboardList, Building2, Bell, Warehouse, BarChart3 } from "lucide-react";

const features = [
  {
    title: "Real-Time Inventory Sync",
    description: "Every sale updates instantly across all channels. Never oversell again. Always know exactly what you have in stock.",
    icon: RefreshCw,
    color: "blue",
    size: "large",
  },
  {
    title: "Digital Pick Lists",
    description: "Optimized routes, barcode scanning, batch processing. Your warehouse team moves faster.",
    icon: ClipboardList,
    color: "green",
    size: "medium",
  },
  {
    title: "Wholesale Order Management",
    description: "Case packs, pallets, MOQs, NET terms. Built for B2B from the ground up.",
    icon: Building2,
    color: "gold",
    size: "medium",
  },
  {
    title: "Low Stock Alerts & Auto-Reorder",
    description: "AI-powered reorder suggestions keep you stocked.",
    icon: Bell,
    color: "blue",
    size: "small",
  },
  {
    title: "Multi-Warehouse Support",
    description: "Manage inventory across multiple locations seamlessly.",
    icon: Warehouse,
    color: "green",
    size: "small",
  },
  {
    title: "Reports & Analytics",
    description: "Insights that drive smarter inventory decisions.",
    icon: BarChart3,
    color: "navy",
    size: "small",
  },
];

const colorMap = {
  blue: {
    bg: "bg-[var(--wms-blue)]/10",
    icon: "text-[var(--wms-blue)]",
    border: "group-hover:border-[var(--wms-blue)]/30",
  },
  green: {
    bg: "bg-[var(--wms-green)]/10",
    icon: "text-[var(--wms-green)]",
    border: "group-hover:border-[var(--wms-green)]/30",
  },
  gold: {
    bg: "bg-[var(--wms-gold)]/10",
    icon: "text-[var(--wms-gold)]",
    border: "group-hover:border-[var(--wms-gold)]/30",
  },
  navy: {
    bg: "bg-[var(--wms-navy)]/10",
    icon: "text-[var(--wms-navy)]",
    border: "group-hover:border-[var(--wms-navy)]/30",
  },
};

export function WmsFeatures() {
  return (
    <section id="features" className="py-24 bg-[var(--wms-light)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--wms-text)] mb-4">
            Everything you need to run your warehouse
          </h2>
          <p className="text-lg text-[var(--wms-text-muted)] max-w-2xl mx-auto">
            Powerful features that scale with your business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const colors = colorMap[feature.color as keyof typeof colorMap];
            const Icon = feature.icon;
            const isLarge = feature.size === "large";

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`group relative bg-white rounded-2xl p-8 border border-border/50 hover:shadow-xl transition-all duration-300 ${colors.border} ${
                  isLarge ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                {/* Spotlight Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-[var(--wms-blue)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center mb-6`}>
                    <Icon className={`w-7 h-7 ${colors.icon}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[var(--wms-text)] mb-3">
                    {feature.title}
                  </h3>
                  
                  <p className="text-[var(--wms-text-muted)] leading-relaxed">
                    {feature.description}
                  </p>

                  {isLarge && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {["Shopify", "Amazon", "Faire", "WooCommerce", "BigCommerce"].map((platform) => (
                        <span
                          key={platform}
                          className="px-3 py-1 bg-[var(--wms-light)] rounded-full text-sm text-[var(--wms-text-muted)]"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
