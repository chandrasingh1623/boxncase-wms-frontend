"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is BoxNCase WMS really free?",
    answer: "Yes, 100% free. No credit card required, no hidden fees, no usage limits. We make money when you sell on the BoxNCase marketplace, not from software subscriptions. You get enterprise-grade WMS without paying a dime.",
  },
  {
    question: "Do I have to sell on BoxNCase marketplace to use the WMS?",
    answer: "No, the WMS is completely standalone. You can use it purely for inventory management across your existing channels. However, listing on the marketplace is free and gives you access to 13,000+ wholesale buyers.",
  },
  {
    question: "What sales channels does BoxNCase WMS integrate with?",
    answer: "We support all major e-commerce and wholesale platforms including Shopify, Amazon, Faire, WooCommerce, BigCommerce, and more. Plus, we have direct integrations with shipping carriers like ShipStation and accounting tools like QuickBooks.",
  },
  {
    question: "Can I manage multiple warehouse locations?",
    answer: "Yes, BoxNCase WMS supports multi-warehouse inventory management. Track stock levels across multiple locations, transfer inventory between warehouses, and get a unified view of your entire operation.",
  },
  {
    question: "How is BoxNCase WMS different from Shopify's inventory management?",
    answer: "Shopify's built-in inventory is basic — it tracks stock but doesn't help you manage a warehouse. BoxNCase WMS gives you pick lists, barcode scanning, batch processing, case pack management, B2B order handling, and multi-channel sync that Shopify doesn't offer.",
  },
  {
    question: "Is my data safe and secure?",
    answer: "Absolutely. We use 256-bit encryption, SOC 2 compliant infrastructure, and regular security audits. Your data is yours — you maintain full ownership and can export it anytime. We never sell or share your information.",
  },
  {
    question: "How long does it take to set up?",
    answer: "Most brands are up and running in 15 minutes. Connect your channels, import your catalog, and you're ready to go. Our onboarding team is available to help if you need assistance with more complex setups.",
  },
];

export function WmsFaq() {
  return (
    <section id="faq" className="py-24 bg-[var(--wms-light)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--wms-text)] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-[var(--wms-text-muted)]">
            Everything you need to know about BoxNCase WMS
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-xl border border-border/50 px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-[var(--wms-text)] hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[var(--wms-text-muted)] pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
