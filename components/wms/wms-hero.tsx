"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoWalkthrough } from "./demo-walkthrough";
import Link from "next/link";

export function WmsHero() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <section id="demo" className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a3d] via-[#004aad] to-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(201,162,39,0.08),transparent)]" />

        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Headline with word-by-word animation */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight text-balance font-[var(--font-heading)]"
            >
              <span className="text-[#c9a227]">Free</span> Warehouse Management{" "}
              <br className="hidden sm:block" />
              for Specialty Food Brands
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto text-pretty"
            >
              Track inventory, manage pick lists, monitor cold chain, and sync
              with BoxNCase marketplace — all from one dashboard.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                asChild
                size="lg"
                className="relative bg-[var(--wms-blue)] hover:bg-[#003580] text-white font-semibold px-8 py-6 text-lg group overflow-hidden rounded-lg shadow-lg shadow-blue-900/30"
              >
                <Link href="/signup">
                  <span className="relative z-10 flex items-center gap-2">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setDemoOpen(true)}
                className="border-white/30 text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-6 text-lg bg-transparent"
              >
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Powered by badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-2 justify-center mt-6"
            >
              <span className="text-sm text-white/40">Powered by</span>
              <img
                src="/powered-by-icon.png"
                alt="BoxNCase"
                className="h-5 md:h-6"
              />
            </motion.div>

            {/* Product Screenshot */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-16 relative"
            >
              <div className="relative mx-auto max-w-5xl perspective-[1200px]">
                {/* Browser Frame */}
                <div className="md:[transform:rotateX(2deg)] transition-transform hover:[transform:rotateX(0deg)] duration-700">
                  <div className="bg-[#0a1628] rounded-t-xl p-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-white/10 rounded-md px-4 py-1.5 text-white/50 text-sm text-center">
                        wms.boxncase.com
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Screenshot */}
                  <div className="bg-white rounded-b-xl shadow-2xl overflow-hidden border border-gray-200">
                    <div className="aspect-[16/9] bg-gradient-to-br from-[#f8fafc] to-white p-4 md:p-6">
                      {/* Mock Dashboard UI */}
                      <div className="h-full grid grid-cols-12 gap-3 md:gap-4">
                        {/* Sidebar */}
                        <div className="col-span-2 bg-white rounded-lg shadow-sm border p-3 space-y-2.5 hidden sm:block">
                          <div className="w-full h-7 bg-[var(--wms-blue)]/10 rounded flex items-center px-2">
                            <div className="w-3 h-3 bg-[var(--wms-blue)]/40 rounded" />
                          </div>
                          <div className="w-3/4 h-5 bg-gray-100 rounded" />
                          <div className="w-full h-5 bg-gray-100 rounded" />
                          <div className="w-5/6 h-5 bg-gray-100 rounded" />
                          <div className="w-full h-5 bg-[var(--wms-green)]/15 rounded" />
                          <div className="w-2/3 h-5 bg-gray-100 rounded" />
                        </div>

                        {/* Main Content */}
                        <div className="col-span-12 sm:col-span-10 space-y-3 md:space-y-4">
                          {/* Top Stats */}
                          <div className="grid grid-cols-4 gap-2 md:gap-4">
                            {[
                              { label: "Orders Today", value: "127", color: "text-[var(--wms-blue)]" },
                              { label: "Pending Pick", value: "34", color: "text-[var(--wms-gold)]" },
                              { label: "Shipped", value: "89", color: "text-[var(--wms-green)]" },
                              { label: "Low Stock", value: "12", color: "text-red-500" },
                            ].map((stat) => (
                              <div key={stat.label} className="bg-white rounded-lg shadow-sm border p-2 md:p-4">
                                <div className="text-[10px] md:text-xs text-gray-500">{stat.label}</div>
                                <div className={`text-lg md:text-2xl font-bold font-mono ${stat.color}`}>
                                  {stat.value}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Table Area */}
                          <div className="bg-white rounded-lg shadow-sm border flex-1 p-3 md:p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="w-28 h-5 bg-gray-100 rounded" />
                              <div className="flex gap-2">
                                <div className="w-20 h-6 bg-[var(--wms-blue)]/10 rounded" />
                                <div className="w-16 h-6 bg-gray-100 rounded" />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center gap-3 p-1.5 bg-gray-50 rounded">
                                  <div className="w-3 h-3 bg-[var(--wms-green)] rounded" />
                                  <div className="w-16 h-3 bg-gray-200 rounded" />
                                  <div className="flex-1 h-3 bg-gray-100 rounded" />
                                  <div className="w-12 h-3 bg-gray-200 rounded" />
                                  <div className="w-16 h-5 bg-[var(--wms-blue)]/15 rounded text-[8px] text-center text-[var(--wms-blue)]" />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-4 lg:-left-8 top-1/3 bg-white rounded-lg shadow-xl p-3 border hidden lg:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[var(--wms-green)]/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-[var(--wms-green)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Order Shipped</div>
                      <div className="text-xs text-gray-500">#BNC-4821 &middot; 2 min ago</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-4 lg:-right-8 top-1/2 bg-white rounded-lg shadow-xl p-3 border hidden lg:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[var(--wms-blue)]/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-[var(--wms-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Inventory Synced</div>
                      <div className="text-xs text-gray-500">All channels &middot; Just now</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <DemoWalkthrough open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
