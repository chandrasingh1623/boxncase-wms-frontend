"use client";

import { useState, useCallback } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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
}

const steps: DemoStep[] = [
  {
    title: "Your Warehouse at a Glance",
    description:
      "The moment you log in, you see everything that matters. Open orders waiting to ship, inventory alerts, today\u2019s pick lists, and real-time stock levels \u2014 all in one view. No clicking through menus to find what\u2019s urgent.",
    screen: <StepDashboard />,
  },
  {
    title: "Import Your Full Catalog in Minutes",
    description:
      "Drag and drop a CSV, connect your Shopify store, or add products manually. Every product gets full traceability \u2014 SKU, barcode, lot tracking, expiry dates, case pack sizes, cold chain requirements. Built for food, not generic widgets.",
    screen: <StepProducts />,
  },
  {
    title: "Know Exactly What\u2019s Where",
    description:
      "Every item tracked to the bin level. See what\u2019s in Zone A, Aisle 2, Rack 3, Bin 01. Scan barcodes to look up any product instantly. Color-coded zones for dry, cold, and frozen storage. Real-time accuracy, zero guesswork.",
    screen: <StepInventory />,
  },
  {
    title: "Scan It In. Done.",
    description:
      "When a shipment arrives, scan each item\u2019s barcode to receive it into the system. Automatically records lot numbers, manufacturing dates, and expiry dates. Assigns bin locations based on zone requirements. Cold chain items get flagged if temperature isn\u2019t logged.",
    screen: <StepReceiving />,
  },
  {
    title: "Smart Pick Routes, Zero Wasted Steps",
    description:
      "When orders come in, the system generates optimized pick lists that group items by zone and route your team through the warehouse in the most efficient path. Batch multiple orders into one pick run. Scan to verify every item.",
    screen: <StepPicklists />,
  },
  {
    title: "Every Order, Every Channel, One View",
    description:
      "Orders flow in from BoxNCase marketplace, your Shopify store, or manual entry. See status at a glance \u2014 pending, picking, packed, shipped. Priority flags ensure urgent orders get picked first. Tracking numbers sync back automatically.",
    screen: <StepOrders />,
  },
  {
    title: "Data That Drives Decisions",
    description:
      "See your warehouse performance at a glance. Fulfillment speed, inventory accuracy, shrinkage rates, and order velocity. Know which products move fastest, which are sitting, and when to reorder \u2014 all without exporting to Excel.",
    screen: <StepAnalytics />,
  },
  {
    title: "Ready to Transform Your Warehouse?",
    description:
      "You\u2019ve seen it. Now experience it. Set up takes less than 5 minutes \u2014 import your catalog, configure your zones, and start scanning. Free forever for BoxNCase brands.",
    screen: <StepGetStarted />,
  },
];

export function DemoWalkthrough({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleClose = useCallback(() => {
    setCurrentStep(0);
    onClose();
  }, [onClose]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        showCloseButton={false}
        className="!flex !flex-col !max-w-7xl !w-[95vw] !h-[90vh] !p-0 !gap-0 sm:!max-w-7xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b bg-white flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/logo.png" alt="BoxNCase WMS" className="h-6 flex-shrink-0" />
            <span className="text-sm font-medium text-gray-500 truncate">
              Product Tour \u2014 Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          {/* Progress bar */}
          <div className="flex-1 mx-4 md:mx-8 max-w-md">
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#004aad] rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
              />
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
          {/* Left: Narration panel */}
          <div className="w-full md:w-80 bg-gray-50 border-b md:border-b-0 md:border-r p-4 md:p-6 flex flex-col flex-shrink-0 md:max-h-full">
            <div className="flex-1 overflow-y-auto">
              <div className="text-xs font-semibold text-[#004aad] uppercase tracking-wider mb-2">
                Step {currentStep + 1}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {steps[currentStep].title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {steps[currentStep].description}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex gap-2 mt-4 md:mt-6 pt-4 border-t flex-shrink-0">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="flex-1 flex items-center justify-center gap-1 py-2.5 rounded-lg border text-sm font-medium disabled:opacity-30 hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="flex-1 flex items-center justify-center gap-1 py-2.5 rounded-lg bg-[#004aad] text-white text-sm font-medium hover:bg-[#003580] transition-colors"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="/signup"
                  onClick={handleClose}
                  className="flex-1 flex items-center justify-center py-2.5 rounded-lg bg-[#499c70] text-white text-sm font-medium hover:bg-[#3d8660] transition-colors"
                >
                  Get Started Free &rarr;
                </a>
              )}
            </div>
          </div>

          {/* Right: Mock UI Screen */}
          <div className="flex-1 bg-gray-100 p-3 md:p-6 overflow-y-auto min-h-0">
            {/* Mobile message */}
            <div className="md:hidden text-center py-8 text-gray-500 text-sm">
              <p className="mb-2">For the best experience, view this demo on a larger screen.</p>
              <a href="/signup" className="text-[#004aad] font-medium underline">
                Or get started free now &rarr;
              </a>
            </div>
            {/* Desktop screen */}
            <div className="hidden md:block w-full mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-xl shadow-xl border overflow-hidden"
                >
                  {steps[currentStep].screen}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
