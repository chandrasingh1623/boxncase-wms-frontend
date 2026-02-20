"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlipWords } from "./flip-words";
import Link from "next/link";

const words = ["food brands", "specialty brands", "CPG companies", "wholesale vendors"];

export function WmsHero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--wms-light)] to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,74,173,0.1),rgba(255,255,255,0))]" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23004aad' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--wms-green)]/10 text-[var(--wms-green)] text-sm font-medium">
              <span className="text-[var(--wms-gold)]">&#10022;</span>
              Free forever. No credit card required.
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--wms-text)] leading-tight text-balance"
          >
            Free warehouse management for{" "}
            <FlipWords words={words} />
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg text-[var(--wms-text-muted)] max-w-2xl mx-auto text-pretty"
          >
            Sync inventory across Shopify, Amazon, Faire, and your own channels. 
            Pick, pack, and ship from anywhere. Zero cost. Zero catch.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="relative bg-[var(--wms-blue)] hover:bg-[var(--wms-blue)]/90 text-white font-semibold px-8 py-6 text-base group overflow-hidden"
            >
              <Link href="/signup">
                <span className="relative z-10 flex items-center gap-2">
                  Start Free — No Card Needed
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[var(--wms-blue)] to-[#003580] opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[var(--wms-text)]/20 text-[var(--wms-text)] hover:bg-[var(--wms-light)] font-semibold px-8 py-6 text-base"
            >
              <Link href="#demo">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </Link>
            </Button>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-5xl">
              {/* Browser Frame */}
              <div className="bg-[var(--wms-navy)] rounded-t-xl p-3 flex items-center gap-2">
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
              <div className="bg-white rounded-b-xl shadow-2xl overflow-hidden border border-[var(--wms-navy)]/10">
                <div className="aspect-[16/9] bg-gradient-to-br from-[var(--wms-light)] to-white p-6">
                  {/* Mock Dashboard UI */}
                  <div className="h-full grid grid-cols-12 gap-4">
                    {/* Sidebar */}
                    <div className="col-span-2 bg-white rounded-lg shadow-sm border p-4 space-y-3">
                      <div className="w-full h-8 bg-[var(--wms-blue)]/10 rounded" />
                      <div className="w-3/4 h-6 bg-muted rounded" />
                      <div className="w-full h-6 bg-muted rounded" />
                      <div className="w-5/6 h-6 bg-muted rounded" />
                      <div className="w-full h-6 bg-[var(--wms-green)]/20 rounded" />
                      <div className="w-2/3 h-6 bg-muted rounded" />
                    </div>
                    
                    {/* Main Content */}
                    <div className="col-span-10 space-y-4">
                      {/* Top Stats */}
                      <div className="grid grid-cols-4 gap-4">
                        {[
                          { label: "Orders Today", value: "127", color: "blue" },
                          { label: "Pending Pick", value: "34", color: "gold" },
                          { label: "Shipped", value: "89", color: "green" },
                          { label: "Low Stock", value: "12", color: "red" },
                        ].map((stat) => (
                          <div key={stat.label} className="bg-white rounded-lg shadow-sm border p-4">
                            <div className="text-xs text-[var(--wms-text-muted)]">{stat.label}</div>
                            <div className={`text-2xl font-bold font-mono ${
                              stat.color === "blue" ? "text-[var(--wms-blue)]" :
                              stat.color === "gold" ? "text-[var(--wms-gold)]" :
                              stat.color === "green" ? "text-[var(--wms-green)]" :
                              "text-red-500"
                            }`}>
                              {stat.value}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {/* Table Area */}
                      <div className="bg-white rounded-lg shadow-sm border flex-1 p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-32 h-6 bg-muted rounded" />
                          <div className="flex gap-2">
                            <div className="w-24 h-8 bg-[var(--wms-blue)]/10 rounded" />
                            <div className="w-24 h-8 bg-muted rounded" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-4 p-2 bg-muted/30 rounded">
                              <div className="w-4 h-4 bg-[var(--wms-green)] rounded" />
                              <div className="w-20 h-4 bg-muted rounded" />
                              <div className="flex-1 h-4 bg-muted rounded" />
                              <div className="w-16 h-4 bg-muted rounded" />
                              <div className="w-20 h-6 bg-[var(--wms-blue)]/20 rounded" />
                            </div>
                          ))}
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
                className="absolute -left-8 top-1/3 bg-white rounded-lg shadow-xl p-4 border hidden lg:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--wms-green)]/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-[var(--wms-green)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--wms-text)]">Order Shipped</div>
                    <div className="text-xs text-[var(--wms-text-muted)]">#ORD-2847 • 2 min ago</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-8 top-1/2 bg-white rounded-lg shadow-xl p-4 border hidden lg:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--wms-blue)]/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-[var(--wms-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--wms-text)]">Inventory Synced</div>
                    <div className="text-xs text-[var(--wms-text-muted)]">All channels • Just now</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
