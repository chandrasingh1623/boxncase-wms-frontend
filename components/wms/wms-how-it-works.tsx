"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, Package, Truck, Store } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Connect Your Channels",
    description: "Link Shopify, Amazon, Faire, and more. Inventory syncs automatically across all your sales channels in real-time.",
    icon: Link2,
    color: "blue",
    features: ["Shopify", "Amazon", "Faire", "WooCommerce", "BigCommerce"],
  },
  {
    id: 2,
    title: "Import Your Catalog",
    description: "Products, variants, and SKUs import instantly. Case packs, pallets, and MOQs are native — built for wholesale from day one.",
    icon: Package,
    color: "green",
    features: ["SKU Management", "Case Packs", "Variants", "Barcode Support"],
  },
  {
    id: 3,
    title: "Pick, Pack & Ship",
    description: "Digital pick lists, barcode scanning, and batch label printing. Ship faster with optimized warehouse routes.",
    icon: Truck,
    color: "gold",
    features: ["Pick Lists", "Barcode Scanning", "Batch Labels", "Route Optimization"],
  },
  {
    id: 4,
    title: "Sell on BoxNCase",
    description: "Your products go live to 13,000+ wholesale buyers across all 50 states. Grow your distribution effortlessly.",
    icon: Store,
    color: "navy",
    features: ["13K+ Buyers", "All 50 States", "Wholesale Portal", "NET Terms"],
  },
];

const colorMap = {
  blue: {
    bg: "bg-[var(--wms-blue)]/10",
    border: "border-[var(--wms-blue)]",
    text: "text-[var(--wms-blue)]",
    ring: "ring-[var(--wms-blue)]",
  },
  green: {
    bg: "bg-[var(--wms-green)]/10",
    border: "border-[var(--wms-green)]",
    text: "text-[var(--wms-green)]",
    ring: "ring-[var(--wms-green)]",
  },
  gold: {
    bg: "bg-[var(--wms-gold)]/10",
    border: "border-[var(--wms-gold)]",
    text: "text-[var(--wms-gold)]",
    ring: "ring-[var(--wms-gold)]",
  },
  navy: {
    bg: "bg-[var(--wms-navy)]/10",
    border: "border-[var(--wms-navy)]",
    text: "text-[var(--wms-navy)]",
    ring: "ring-[var(--wms-navy)]",
  },
};

export function WmsHowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--wms-text)] mb-4">
            Up and running in <span className="text-[var(--wms-blue)]">15 minutes</span>
          </h2>
          <p className="text-lg text-[var(--wms-text-muted)] max-w-2xl mx-auto">
            Four simple steps to transform your warehouse operations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Tabs */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const colors = colorMap[step.color as keyof typeof colorMap];
              const isActive = activeStep === index;
              const Icon = step.icon;

              return (
                <motion.button
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
                    isActive
                      ? `${colors.bg} ${colors.border} shadow-lg`
                      : "bg-white border-transparent hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        isActive ? colors.bg : "bg-muted"
                      }`}
                    >
                      <span className={`font-mono font-bold text-lg ${isActive ? colors.text : "text-muted-foreground"}`}>
                        {step.id}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className={`w-5 h-5 ${isActive ? colors.text : "text-muted-foreground"}`} />
                        <h3 className={`font-semibold text-lg ${isActive ? "text-[var(--wms-text)]" : "text-muted-foreground"}`}>
                          {step.title}
                        </h3>
                      </div>
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="text-[var(--wms-text-muted)] mb-4">
                              {step.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {step.features.map((feature) => (
                                <span
                                  key={feature}
                                  className={`px-3 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="bg-[var(--wms-light)] rounded-2xl p-8 aspect-square flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-md"
                >
                  {/* Step 1: Connection Visual */}
                  {activeStep === 0 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        {["Shopify", "Amazon", "Faire"].map((platform, i) => (
                          <motion.div
                            key={platform}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl p-4 shadow-sm border text-center"
                          >
                            <div className="w-10 h-10 bg-[var(--wms-blue)]/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
                              <span className="font-bold text-[var(--wms-blue)]">{platform.charAt(0)}</span>
                            </div>
                            <span className="text-xs font-medium text-[var(--wms-text)]">{platform}</span>
                          </motion.div>
                        ))}
                      </div>
                      <div className="flex justify-center">
                        <motion.div
                          animate={{ y: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-8 h-8 bg-[var(--wms-green)] rounded-full flex items-center justify-center"
                        >
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                        </motion.div>
                      </div>
                      <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[var(--wms-blue)]">
                        <div className="text-center">
                          <div className="text-lg font-bold text-[var(--wms-text)]">BoxNCase WMS</div>
                          <div className="text-sm text-[var(--wms-green)]">All channels synced</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Catalog Visual */}
                  {activeStep === 1 && (
                    <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
                      <div className="bg-[var(--wms-light)] px-4 py-3 border-b">
                        <span className="text-sm font-medium text-[var(--wms-text)]">Product Catalog</span>
                      </div>
                      <div className="p-4 space-y-3">
                        {[
                          { sku: "GD-001", name: "Organic Granola", qty: "240", unit: "cases" },
                          { sku: "GD-002", name: "Honey Clusters", qty: "180", unit: "cases" },
                          { sku: "GD-003", name: "Nut Mix Premium", qty: "96", unit: "cases" },
                        ].map((product, i) => (
                          <motion.div
                            key={product.sku}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="flex items-center gap-4 p-3 bg-[var(--wms-light)] rounded-lg"
                          >
                            <div className="w-10 h-10 bg-[var(--wms-green)]/20 rounded flex items-center justify-center">
                              <Package className="w-5 h-5 text-[var(--wms-green)]" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-sm text-[var(--wms-text)]">{product.name}</div>
                              <div className="text-xs text-[var(--wms-text-muted)] font-mono">{product.sku}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-mono font-bold text-[var(--wms-blue)]">{product.qty}</div>
                              <div className="text-xs text-[var(--wms-text-muted)]">{product.unit}</div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Shipping Visual */}
                  {activeStep === 2 && (
                    <div className="space-y-4">
                      <div className="bg-white rounded-xl shadow-lg border p-4">
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-medium text-[var(--wms-text)]">Pick List #2847</span>
                          <span className="px-2 py-1 bg-[var(--wms-gold)]/20 text-[var(--wms-gold)] text-xs font-medium rounded">In Progress</span>
                        </div>
                        <div className="space-y-2">
                          {["A-12-3", "B-04-1", "C-08-2"].map((loc, i) => (
                            <motion.div
                              key={loc}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: i * 0.2 }}
                              className="flex items-center gap-3 p-2 bg-[var(--wms-light)] rounded"
                            >
                              <div className={`w-5 h-5 rounded flex items-center justify-center ${i === 0 ? "bg-[var(--wms-green)]" : "border-2 border-muted-foreground"}`}>
                                {i === 0 && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                              </div>
                              <span className="font-mono text-sm text-[var(--wms-text)]">{loc}</span>
                              <span className="flex-1 text-sm text-[var(--wms-text-muted)]">Product {i + 1}</span>
                              <span className="text-sm font-medium">x{(i + 1) * 2}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="bg-[var(--wms-green)] rounded-xl p-4 text-center text-white"
                      >
                        <Truck className="w-8 h-8 mx-auto mb-2" />
                        <span className="font-medium">Ready to Ship</span>
                      </motion.div>
                    </div>
                  )}

                  {/* Step 4: Marketplace Visual */}
                  {activeStep === 3 && (
                    <div className="space-y-4">
                      <div className="text-center mb-6">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--wms-green)]/20 rounded-full"
                        >
                          <span className="w-2 h-2 bg-[var(--wms-green)] rounded-full animate-pulse" />
                          <span className="text-sm font-medium text-[var(--wms-green)]">Products Live</span>
                        </motion.div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { stat: "13,000+", label: "Wholesale Buyers" },
                          { stat: "50", label: "States Covered" },
                          { stat: "24/7", label: "Marketplace Access" },
                          { stat: "NET 30", label: "Payment Terms" },
                        ].map((item, i) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-xl p-4 shadow-sm border text-center"
                          >
                            <div className="font-mono font-bold text-2xl text-[var(--wms-blue)]">{item.stat}</div>
                            <div className="text-xs text-[var(--wms-text-muted)]">{item.label}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
