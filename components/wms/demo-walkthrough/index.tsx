"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X, Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { StepDashboard } from "./step-dashboard";
import { StepProducts } from "./step-products";
import { StepInventory } from "./step-inventory";
import { StepReceiving } from "./step-receiving";
import { StepPicklists } from "./step-picklists";
import { StepOrders } from "./step-orders";
import { StepAnalytics } from "./step-analytics";
import { StepGetStarted } from "./step-getstarted";

interface DemoStep {
  title: string;
  description: string;
  screen: React.ReactNode;
  duration: number; // ms to show this step
  cursorPath: { x: string; y: string; delay: number }[]; // cursor animation waypoints
}

const steps: DemoStep[] = [
  {
    title: "Your Warehouse at a Glance",
    description:
      "The moment you log in, you see everything that matters. Open orders, inventory alerts, today\u2019s picks, and real-time stock \u2014 all in one view.",
    screen: <StepDashboard />,
    duration: 5500,
    cursorPath: [
      { x: "15%", y: "15%", delay: 0 },
      { x: "35%", y: "12%", delay: 0.8 },
      { x: "65%", y: "12%", delay: 1.6 },
      { x: "50%", y: "40%", delay: 2.4 },
      { x: "35%", y: "65%", delay: 3.4 },
      { x: "70%", y: "70%", delay: 4.2 },
    ],
  },
  {
    title: "Import Your Full Catalog",
    description:
      "Every product gets full traceability \u2014 SKU, barcode, lot tracking, expiry dates, case pack sizes, cold chain requirements. Built for food.",
    screen: <StepProducts />,
    duration: 5000,
    cursorPath: [
      { x: "75%", y: "8%", delay: 0 },
      { x: "40%", y: "18%", delay: 0.8 },
      { x: "50%", y: "35%", delay: 1.6 },
      { x: "50%", y: "48%", delay: 2.4 },
      { x: "50%", y: "60%", delay: 3.2 },
      { x: "50%", y: "75%", delay: 4.0 },
    ],
  },
  {
    title: "Know Exactly What\u2019s Where",
    description:
      "Every item tracked to the bin level. Color-coded zones for dry, cold, and frozen. Scan barcodes to look up any product instantly.",
    screen: <StepInventory />,
    duration: 5500,
    cursorPath: [
      { x: "30%", y: "25%", delay: 0 },
      { x: "30%", y: "45%", delay: 1.0 },
      { x: "60%", y: "30%", delay: 2.0 },
      { x: "85%", y: "40%", delay: 3.0 },
      { x: "55%", y: "82%", delay: 4.0 },
    ],
  },
  {
    title: "Scan It In. Done.",
    description:
      "Scan barcodes to receive shipments. Automatically records lot numbers, expiry dates, and assigns bin locations. Cold chain items get flagged.",
    screen: <StepReceiving />,
    duration: 5000,
    cursorPath: [
      { x: "50%", y: "18%", delay: 0 },
      { x: "40%", y: "35%", delay: 1.0 },
      { x: "40%", y: "48%", delay: 2.0 },
      { x: "40%", y: "62%", delay: 3.0 },
      { x: "70%", y: "88%", delay: 4.0 },
    ],
  },
  {
    title: "Smart Pick Routes",
    description:
      "Optimized pick lists group items by zone and route your team in the most efficient path. Batch multiple orders into one pick run.",
    screen: <StepPicklists />,
    duration: 5000,
    cursorPath: [
      { x: "45%", y: "18%", delay: 0 },
      { x: "45%", y: "32%", delay: 1.0 },
      { x: "45%", y: "48%", delay: 2.0 },
      { x: "45%", y: "62%", delay: 3.0 },
      { x: "45%", y: "78%", delay: 4.0 },
    ],
  },
  {
    title: "Every Order, One View",
    description:
      "Orders flow in from BoxNCase, Shopify, or manual entry. Priority flags ensure urgent orders get picked first. Tracking syncs automatically.",
    screen: <StepOrders />,
    duration: 5000,
    cursorPath: [
      { x: "25%", y: "15%", delay: 0 },
      { x: "45%", y: "15%", delay: 0.8 },
      { x: "50%", y: "35%", delay: 1.8 },
      { x: "50%", y: "50%", delay: 2.8 },
      { x: "50%", y: "65%", delay: 3.6 },
      { x: "40%", y: "85%", delay: 4.2 },
    ],
  },
  {
    title: "Data That Drives Decisions",
    description:
      "Fulfillment speed, accuracy, shrinkage, velocity. Know which products move fastest, which are sitting, and when to reorder.",
    screen: <StepAnalytics />,
    duration: 5500,
    cursorPath: [
      { x: "35%", y: "12%", delay: 0 },
      { x: "60%", y: "12%", delay: 1.0 },
      { x: "50%", y: "45%", delay: 2.0 },
      { x: "35%", y: "72%", delay: 3.2 },
      { x: "70%", y: "72%", delay: 4.2 },
    ],
  },
  {
    title: "Ready to Transform Your Warehouse?",
    description:
      "Set up takes less than 5 minutes \u2014 import your catalog, configure your zones, and start scanning. Free forever for BoxNCase brands.",
    screen: <StepGetStarted />,
    duration: 6000,
    cursorPath: [
      { x: "50%", y: "35%", delay: 0 },
      { x: "50%", y: "48%", delay: 1.5 },
      { x: "50%", y: "62%", delay: 3.0 },
      { x: "50%", y: "75%", delay: 4.5 },
    ],
  },
];

function AnimatedCursor({ path, stepKey }: { path: { x: string; y: string; delay: number }[]; stepKey: number }) {
  return (
    <motion.div
      key={stepKey}
      className="absolute z-30 pointer-events-none"
      initial={{ left: path[0]?.x || "50%", top: path[0]?.y || "50%", opacity: 0 }}
      animate={{
        left: path.map((p) => p.x),
        top: path.map((p) => p.y),
        opacity: [0, 1, 1, 1, 1, 1, 1],
      }}
      transition={{
        duration: path.length * 0.9,
        times: path.map((p, i) => p.delay / (path[path.length - 1].delay || 1)),
        ease: "easeInOut",
      }}
    >
      {/* Cursor */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="drop-shadow-md">
        <path d="M5 3l14 8-6 2-4 6-4-16z" fill="#1e293b" stroke="white" strokeWidth="1.5" />
      </svg>
      {/* Click ripple */}
      <motion.div
        className="absolute -top-2 -left-2 w-6 h-6 rounded-full border-2 border-[#004aad]"
        animate={{ scale: [0, 1.5, 0], opacity: [0.8, 0, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
      />
    </motion.div>
  );
}

export function DemoWalkthrough({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleClose = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    onClose();
  }, [onClose]);

  // Auto-advance
  useEffect(() => {
    if (!open || !isPlaying) return;

    timerRef.current = setTimeout(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        // Loop back to start
        return 0;
      });
    }, steps[currentStep].duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [open, isPlaying, currentStep]);

  const goToStep = (step: number) => {
    setCurrentStep(step);
    // Reset timer by toggling play
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        showCloseButton={false}
        className="!flex !flex-col !max-w-7xl !w-[95vw] !h-[90vh] !p-0 !gap-0 sm:!max-w-7xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b bg-white flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/logo.png" alt="BoxNCase WMS" className="h-6" style={{ mixBlendMode: "multiply" }} />
            <span className="text-sm font-medium text-gray-500 truncate">
              Product Tour
            </span>
          </div>

          {/* Step dots + progress */}
          <div className="flex-1 flex items-center justify-center gap-1.5 mx-4">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => goToStep(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentStep
                    ? "w-8 bg-[#004aad]"
                    : i < currentStep
                    ? "w-1.5 bg-[#004aad]/40"
                    : "w-1.5 bg-gray-200"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Play/Pause */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-md hover:bg-gray-100"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-md hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
          {/* Left: Narration panel */}
          <div className="w-full md:w-72 bg-gray-50 border-b md:border-b-0 md:border-r p-4 md:p-5 flex flex-col flex-shrink-0 md:max-h-full">
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-xs font-semibold text-[#004aad] uppercase tracking-wider mb-2">
                    Step {currentStep + 1} of {steps.length}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {steps[currentStep].title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {steps[currentStep].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Timer bar */}
            {isPlaying && (
              <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  key={`timer-${currentStep}`}
                  className="h-full bg-[#004aad]/30 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: steps[currentStep].duration / 1000, ease: "linear" }}
                />
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-2 mt-3 pt-3 border-t flex-shrink-0">
              <button
                onClick={() => goToStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg border text-sm font-medium disabled:opacity-30 hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => goToStep(currentStep + 1)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-[#004aad] text-white text-sm font-medium hover:bg-[#003580] transition-colors"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="/signup"
                  onClick={handleClose}
                  className="flex-1 flex items-center justify-center py-2 rounded-lg bg-[#499c70] text-white text-sm font-medium hover:bg-[#3d8660] transition-colors"
                >
                  Get Started Free &rarr;
                </a>
              )}
            </div>
          </div>

          {/* Right: Mock UI Screen */}
          <div className="flex-1 bg-gray-100 p-3 md:p-5 overflow-y-auto min-h-0">
            {/* Mobile message */}
            <div className="md:hidden text-center py-8 text-gray-500 text-sm">
              <p className="mb-2">For the best experience, view this demo on a larger screen.</p>
              <a href="/signup" className="text-[#004aad] font-medium underline">
                Or get started free now &rarr;
              </a>
            </div>
            {/* Desktop screen */}
            <div className="hidden md:block w-full mx-auto relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl shadow-xl border overflow-hidden relative"
                >
                  {steps[currentStep].screen}
                  {/* Animated cursor overlay */}
                  <AnimatedCursor
                    path={steps[currentStep].cursorPath}
                    stepKey={currentStep}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
