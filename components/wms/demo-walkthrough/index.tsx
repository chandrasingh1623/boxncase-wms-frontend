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

interface PhaseConfig {
  cursorX: string;
  cursorY: string;
  duration: number; // ms to stay on this phase before advancing
}

interface DemoStep {
  title: string;
  description: string;
  phases: PhaseConfig[];
}

const stepConfigs: DemoStep[] = [
  {
    title: "Your Warehouse at a Glance",
    description:
      "Open orders, inventory alerts, today\u2019s picks, and real-time stock levels \u2014 all in one view.",
    // Dashboard: click stat card → click order row → view detail popover
    phases: [
      { cursorX: "40%", cursorY: "18%", duration: 1800 },   // hover stat cards area
      { cursorX: "35%", cursorY: "48%", duration: 2000 },   // click first order row (#BNC-4821)
      { cursorX: "82%", cursorY: "78%", duration: 2500 },   // view detail popover bottom-right
    ],
  },
  {
    title: "Import Your Full Catalog",
    description:
      "Every product with full traceability \u2014 SKU, barcode, lot tracking, expiry, cold chain. Built for food.",
    // Products: click search bar → type "Brie" → click filtered row → view detail
    phases: [
      { cursorX: "50%", cursorY: "18%", duration: 1500 },   // click search bar
      { cursorX: "42%", cursorY: "18%", duration: 2200 },   // typing in search bar
      { cursorX: "40%", cursorY: "38%", duration: 1800 },   // click Brie row
      { cursorX: "45%", cursorY: "38%", duration: 2200 },   // view detail panel
    ],
  },
  {
    title: "Know Exactly What\u2019s Where",
    description:
      "Every item tracked to the bin level. Color-coded zones for dry, cold, and frozen. Scan to look up any product.",
    // Inventory: view zones → click bin B1-2 in cold zone → view movement history
    phases: [
      { cursorX: "45%", cursorY: "25%", duration: 1800 },   // browse dry zone
      { cursorX: "55%", cursorY: "32%", duration: 2000 },   // click bin B1-2 in cold zone
      { cursorX: "50%", cursorY: "80%", duration: 2500 },   // scroll to movement history
    ],
  },
  {
    title: "Scan It In. Done.",
    description:
      "Scan barcodes to receive. Lot numbers, expiry dates, and bin locations assigned automatically.",
    // Receiving: view → click scan input → scan item → item completes
    phases: [
      { cursorX: "50%", cursorY: "22%", duration: 1500 },   // view receiving screen
      { cursorX: "45%", cursorY: "22%", duration: 1800 },   // click scan input, type SKU
      { cursorX: "40%", cursorY: "62%", duration: 2000 },   // click Parmigiano row area
      { cursorX: "40%", cursorY: "62%", duration: 2000 },   // item completes
    ],
  },
  {
    title: "Smart Pick Routes",
    description:
      "Optimized pick lists group items by zone. Batch multiple orders into one pick run.",
    // Picklists: view → check Callebaut → check Manuka → view progress
    phases: [
      { cursorX: "27%", cursorY: "32%", duration: 1500 },   // view first DRY item checkbox
      { cursorX: "27%", cursorY: "32%", duration: 1800 },   // click Callebaut checkbox
      { cursorX: "27%", cursorY: "38%", duration: 1800 },   // click Manuka Honey checkbox
      { cursorX: "50%", cursorY: "90%", duration: 2000 },   // view progress bar
    ],
  },
  {
    title: "Every Order, One View",
    description:
      "Orders from BoxNCase, Shopify, or manual entry. Priority flags, status tracking, automatic sync.",
    // Orders: view → click Pending tab → click order row → click generate button
    phases: [
      { cursorX: "40%", cursorY: "14%", duration: 1500 },   // view tabs area
      { cursorX: "35%", cursorY: "14%", duration: 1800 },   // click Pending tab
      { cursorX: "45%", cursorY: "42%", duration: 1800 },   // click #BNC-4821 row
      { cursorX: "75%", cursorY: "88%", duration: 2200 },   // click Generate Pick List button
    ],
  },
  {
    title: "Data That Drives Decisions",
    description:
      "Fulfillment speed, accuracy, shrinkage, velocity. Know what moves and when to reorder.",
    // Analytics: view → highlight KPI card → hover bar chart tooltip
    phases: [
      { cursorX: "33%", cursorY: "20%", duration: 1800 },   // hover first KPI card
      { cursorX: "33%", cursorY: "20%", duration: 2000 },   // click KPI card (highlights)
      { cursorX: "62%", cursorY: "52%", duration: 2500 },   // hover tallest bar in chart
    ],
  },
  {
    title: "Ready to Transform Your Warehouse?",
    description:
      "Set up in under 5 minutes \u2014 import catalog, configure zones, start scanning.",
    // GetStarted: view checklist → check last item → hover CTA
    phases: [
      { cursorX: "42%", cursorY: "55%", duration: 2000 },   // view checklist
      { cursorX: "42%", cursorY: "62%", duration: 2000 },   // click last checkbox
      { cursorX: "50%", cursorY: "75%", duration: 2500 },   // hover CTA button
    ],
  },
];

function StepScreen({ stepIndex, phase }: { stepIndex: number; phase: number }) {
  switch (stepIndex) {
    case 0: return <StepDashboard phase={phase} />;
    case 1: return <StepProducts phase={phase} />;
    case 2: return <StepInventory phase={phase} />;
    case 3: return <StepReceiving phase={phase} />;
    case 4: return <StepPicklists phase={phase} />;
    case 5: return <StepOrders phase={phase} />;
    case 6: return <StepAnalytics phase={phase} />;
    case 7: return <StepGetStarted phase={phase} />;
    default: return null;
  }
}

function AnimatedCursor({ x, y, clicking }: { x: string; y: string; clicking: boolean }) {
  return (
    <motion.div
      className="absolute z-30 pointer-events-none"
      animate={{ left: x, top: y }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="drop-shadow-md">
        <path d="M5 3l14 8-6 2-4 6-4-16z" fill="#1e293b" stroke="white" strokeWidth="1.5" />
      </svg>
      {clicking && (
        <motion.div
          className="absolute -top-2 -left-2 w-6 h-6 rounded-full border-2 border-[#004aad]"
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 0.5 }}
          key={`${x}-${y}`}
        />
      )}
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
  const [currentPhase, setCurrentPhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [clicking, setClicking] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const config = stepConfigs[currentStep];
  const phaseConfig = config.phases[currentPhase] || config.phases[config.phases.length - 1];

  const handleClose = useCallback(() => {
    setCurrentStep(0);
    setCurrentPhase(0);
    setIsPlaying(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    onClose();
  }, [onClose]);

  // Auto-advance phases and steps
  useEffect(() => {
    if (!open || !isPlaying) return;

    timerRef.current = setTimeout(() => {
      const maxPhase = config.phases.length - 1;
      if (currentPhase < maxPhase) {
        // Show click ripple
        setClicking(true);
        setTimeout(() => setClicking(false), 500);
        setCurrentPhase((p) => p + 1);
      } else {
        // Advance to next step
        const nextStep = currentStep < stepConfigs.length - 1 ? currentStep + 1 : 0;
        setCurrentStep(nextStep);
        setCurrentPhase(0);
      }
    }, phaseConfig.duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [open, isPlaying, currentStep, currentPhase, config, phaseConfig]);

  const goToStep = (step: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentStep(step);
    setCurrentPhase(0);
  };

  // Total duration for progress bar
  const totalDuration = config.phases.reduce((sum, p) => sum + p.duration, 0);
  const elapsedDuration = config.phases.slice(0, currentPhase).reduce((sum, p) => sum + p.duration, 0);
  const progressPct = ((elapsedDuration + phaseConfig.duration) / totalDuration) * 100;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        showCloseButton={false}
        className="!flex !flex-col !max-w-7xl !w-[95vw] !h-[90vh] !p-0 !gap-0 sm:!max-w-7xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b bg-white flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/logo.png" alt="BoxNCase WMS" className="h-6" />
            <span className="text-sm font-medium text-gray-500 truncate">
              Product Tour
            </span>
          </div>

          {/* Step dots */}
          <div className="flex-1 flex items-center justify-center gap-1.5 mx-4">
            {stepConfigs.map((_, i) => (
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
                    Step {currentStep + 1} of {stepConfigs.length}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {config.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {config.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Timer bar */}
            {isPlaying && (
              <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  key={`timer-${currentStep}-${currentPhase}`}
                  className="h-full bg-[#004aad]/30 rounded-full"
                  initial={{ width: `${(elapsedDuration / totalDuration) * 100}%` }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: phaseConfig.duration / 1000, ease: "linear" }}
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
              {currentStep < stepConfigs.length - 1 ? (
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
            <div className="md:hidden text-center py-8 text-gray-500 text-sm">
              <p className="mb-2">For the best experience, view this demo on a larger screen.</p>
              <a href="/signup" className="text-[#004aad] font-medium underline">
                Or get started free now &rarr;
              </a>
            </div>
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
                  <StepScreen stepIndex={currentStep} phase={currentPhase} />
                  <AnimatedCursor
                    x={phaseConfig.cursorX}
                    y={phaseConfig.cursorY}
                    clicking={clicking}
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
