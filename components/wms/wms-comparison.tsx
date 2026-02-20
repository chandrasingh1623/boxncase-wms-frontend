"use client";

import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const features = [
  {
    name: "Pricing",
    boxncase: { value: "FREE", highlight: true },
    cin7: { value: "From $349/mo" },
    shipbob: { value: "Custom pricing" },
  },
  {
    name: "Users",
    boxncase: { value: "Unlimited", highlight: true },
    cin7: { value: "2 (add-ons extra)" },
    shipbob: { value: "Limited" },
  },
  {
    name: "Monthly Orders",
    boxncase: { value: "Unlimited", highlight: true },
    cin7: { value: "300-5000+" },
    shipbob: { value: "Volume-based" },
  },
  {
    name: "Multichannel Sync",
    boxncase: { value: true },
    cin7: { value: true },
    shipbob: { value: "partial", label: "Limited" },
  },
  {
    name: "Pick/Pack/Ship",
    boxncase: { value: true },
    cin7: { value: "partial", label: "Add-on" },
    shipbob: { value: true },
  },
  {
    name: "BoxNCase Marketplace",
    boxncase: { value: true, label: "Built-in" },
    cin7: { value: false },
    shipbob: { value: false },
  },
  {
    name: "AI-Powered Reorder",
    boxncase: { value: true },
    cin7: { value: false },
    shipbob: { value: false },
  },
  {
    name: "Wholesale (B2B) Native",
    boxncase: { value: true },
    cin7: { value: "partial", label: "Partial" },
    shipbob: { value: false },
  },
];

function CellValue({ data }: { data: { value: string | boolean; highlight?: boolean; label?: string } }) {
  if (typeof data.value === "boolean") {
    return data.value ? (
      <div className="flex items-center justify-center gap-2">
        <div className="w-6 h-6 rounded-full bg-[var(--wms-green)]/20 flex items-center justify-center">
          <Check className="w-4 h-4 text-[var(--wms-green)]" />
        </div>
        {data.label && <span className="text-sm text-[var(--wms-text-muted)]">{data.label}</span>}
      </div>
    ) : (
      <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mx-auto">
        <X className="w-4 h-4 text-red-500" />
      </div>
    );
  }
  
  if (data.value === "partial") {
    return (
      <div className="flex items-center justify-center gap-2">
        <div className="w-6 h-6 rounded-full bg-[var(--wms-gold)]/20 flex items-center justify-center">
          <Minus className="w-4 h-4 text-[var(--wms-gold)]" />
        </div>
        {data.label && <span className="text-sm text-[var(--wms-text-muted)]">{data.label}</span>}
      </div>
    );
  }

  return (
    <span className={`font-mono ${data.highlight ? "text-[var(--wms-green)] font-bold text-lg" : "text-[var(--wms-text-muted)]"}`}>
      {data.value}
    </span>
  );
}

export function WmsComparison() {
  return (
    <section id="pricing" className="py-24 bg-[var(--wms-light)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--wms-text)] mb-4 text-balance">
            Enterprise-grade WMS. <span className="text-[var(--wms-green)]">$0/month.</span>
          </h2>
          <p className="text-lg text-[var(--wms-text-muted)] max-w-2xl mx-auto">
            Why pay $349/month for warehouse software when BoxNCase gives it to you for free?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th className="text-left py-4 px-6 text-sm font-medium text-[var(--wms-text-muted)]">
                  Feature
                </th>
                <th className="py-4 px-6">
                  <div className="bg-[var(--wms-gold)]/10 border-2 border-[var(--wms-gold)] rounded-xl py-4 px-6">
                    <div className="text-lg font-bold text-[var(--wms-text)]">BoxNCase WMS</div>
                    <div className="text-sm text-[var(--wms-gold)] font-medium">Recommended</div>
                  </div>
                </th>
                <th className="py-4 px-6">
                  <div className="bg-white rounded-xl py-4 px-6 border">
                    <div className="text-lg font-bold text-[var(--wms-text)]">Cin7 Core</div>
                    <div className="text-sm text-[var(--wms-text-muted)]">Competitor</div>
                  </div>
                </th>
                <th className="py-4 px-6">
                  <div className="bg-white rounded-xl py-4 px-6 border">
                    <div className="text-lg font-bold text-[var(--wms-text)]">ShipBob WMS</div>
                    <div className="text-sm text-[var(--wms-text-muted)]">Competitor</div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <motion.tr
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="border-t border-border/50"
                >
                  <td className="py-4 px-6 text-sm font-medium text-[var(--wms-text)]">
                    {feature.name}
                  </td>
                  <td className="py-4 px-6 text-center bg-[var(--wms-gold)]/5">
                    <CellValue data={feature.boxncase} />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <CellValue data={feature.cin7} />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <CellValue data={feature.shipbob} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
