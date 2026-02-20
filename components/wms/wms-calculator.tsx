"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 500;
    const steps = 20;
    const increment = (value - displayValue) / steps;
    let current = displayValue;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, displayValue]);

  return (
    <span className="font-mono">
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function WmsCalculator() {
  const [ordersPerMonth, setOrdersPerMonth] = useState([1000]);

  // Calculations based on order volume
  const wmsCostSaved = Math.round((ordersPerMonth[0] / 1000) * 349 * 12); // ~$349/mo competitor cost
  const hoursSaved = Math.round((ordersPerMonth[0] / 1000) * 520); // ~520 hrs/yr per 1000 orders
  const marketplaceRevenue = Math.round((ordersPerMonth[0] / 1000) * 24000); // $24k per 1000 orders
  const totalSavings = wmsCostSaved + marketplaceRevenue;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--wms-text)] mb-4">
            How much will you save with BoxNCase WMS?
          </h2>
          <p className="text-lg text-[var(--wms-text-muted)]">
            Move the slider to see your potential savings
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[var(--wms-light)] rounded-2xl p-8 sm:p-12"
        >
          {/* Slider */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-[var(--wms-text)]">
                Orders per month
              </label>
              <span className="text-2xl font-bold text-[var(--wms-blue)] font-mono">
                {ordersPerMonth[0].toLocaleString()}
              </span>
            </div>
            <Slider
              value={ordersPerMonth}
              onValueChange={setOrdersPerMonth}
              min={100}
              max={10000}
              step={100}
              className="[&_[role=slider]]:bg-[var(--wms-blue)] [&_[role=slider]]:border-[var(--wms-blue)] [&_.relative.flex-1]:bg-[var(--wms-blue)]/20 [&_[data-orientation=horizontal]>.relative.h-full]:bg-[var(--wms-blue)]"
            />
            <div className="flex justify-between mt-2 text-xs text-[var(--wms-text-muted)]">
              <span>100</span>
              <span>10,000</span>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border">
              <div className="text-sm text-[var(--wms-text-muted)] mb-2">WMS Cost Eliminated</div>
              <div className="text-3xl font-bold text-[var(--wms-green)]">
                <AnimatedNumber value={wmsCostSaved} prefix="$" suffix="/yr" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border">
              <div className="text-sm text-[var(--wms-text-muted)] mb-2">Time Saved</div>
              <div className="text-3xl font-bold text-[var(--wms-blue)]">
                <AnimatedNumber value={hoursSaved} suffix=" hrs/yr" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border">
              <div className="text-sm text-[var(--wms-text-muted)] mb-2">New Marketplace Revenue</div>
              <div className="text-3xl font-bold text-[var(--wms-gold)]">
                <AnimatedNumber value={marketplaceRevenue} prefix="$" suffix="/yr" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-[var(--wms-blue)] to-[var(--wms-navy)] rounded-xl p-6 text-white">
              <div className="text-sm text-white/70 mb-2">Total Annual Value</div>
              <div className="text-3xl font-bold">
                <AnimatedNumber value={totalSavings} prefix="$" suffix="/yr" />
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="bg-[var(--wms-blue)] hover:bg-[var(--wms-blue)]/90 text-white font-semibold px-8"
            >
              <Link href="/signup">
                Start Saving Today
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
