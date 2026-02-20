"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Cpu, DollarSign } from "lucide-react";

const tabs = [
  {
    id: "platform",
    label: "The Platform",
    icon: Users,
    title: "Gateway to 13K+ buyers, all 50 states",
    description: "BoxNCase isn't just software — it's a marketplace. Your products reach wholesale buyers actively looking for specialty food brands.",
    stats: [
      { value: "13,000+", label: "Active Buyers" },
      { value: "50", label: "States Covered" },
      { value: "2,200+", label: "Brands" },
      { value: "$40M+", label: "GMV Processed" },
    ],
  },
  {
    id: "technology",
    label: "The Technology",
    icon: Cpu,
    title: "Vendure-based, API-first, wholesale-native",
    description: "Built on modern architecture designed for scale. Real-time sync, headless commerce, and enterprise-grade reliability.",
    stats: [
      { value: "99.9%", label: "Uptime" },
      { value: "<100ms", label: "Sync Speed" },
      { value: "REST + GraphQL", label: "API Access" },
      { value: "256-bit", label: "Encryption" },
    ],
  },
  {
    id: "economics",
    label: "The Economics",
    icon: DollarSign,
    title: "Free WMS + lower fees + full data ownership",
    description: "No subscription fees. Lower transaction fees than Faire. And you keep complete ownership of your customer data and relationships.",
    stats: [
      { value: "$0", label: "Monthly Fee" },
      { value: "5%", label: "Transaction Fee" },
      { value: "100%", label: "Data Ownership" },
      { value: "NET 30", label: "Payment Terms" },
    ],
  },
];

export function WmsTrust() {
  const [activeTab, setActiveTab] = useState("platform");
  const activeContent = tabs.find((t) => t.id === activeTab);

  return (
    <section className="py-24 bg-[var(--wms-navy)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--wms-gold)] font-medium mb-4">Powered by BoxNCase</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Built by operators. For operators.
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            We understand food brands because we are one. BoxNCase WMS is the tool we wished existed.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white/10 rounded-xl p-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-white text-[var(--wms-navy)]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeContent && (
            <motion.div
              key={activeContent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {activeContent.title}
              </h3>
              <p className="text-lg text-white/70 max-w-2xl mx-auto mb-12">
                {activeContent.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {activeContent.stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
                  >
                    <div className="font-mono text-3xl sm:text-4xl font-bold text-[var(--wms-gold)] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
