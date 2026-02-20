"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "BoxNCase WMS replaced three tools costing $500/month. Now it's free.",
    name: "Sarah Kim",
    company: "Kim's Artisan Foods",
    role: "Founder & CEO",
  },
  {
    quote: "We went from 50 to 200 orders/day without adding staff.",
    name: "Marcus Rivera",
    company: "Rivera Gourmet",
    role: "Operations Manager",
  },
  {
    quote: "Shopify sync saves us 10 hours a week. The time savings alone are worth it.",
    name: "Lisa Nguyen",
    company: "Pacific Rim Snacks",
    role: "Co-Founder",
  },
  {
    quote: "The marketplace brought us 400 new wholesale accounts in 6 months.",
    name: "David Chen",
    company: "Golden Dragon Foods",
    role: "Director of Sales",
  },
];

export function WmsTestimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--wms-text)] mb-4">
            Brands shipping smarter with BoxNCase WMS
          </h2>
          <p className="text-lg text-[var(--wms-text-muted)] max-w-2xl mx-auto">
            Join thousands of food brands transforming their warehouse operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-lg transition-shadow"
            >
              <Quote className="w-10 h-10 text-[var(--wms-gold)] mb-4" />
              
              <blockquote className="text-xl font-medium text-[var(--wms-text)] mb-6 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--wms-blue)] to-[var(--wms-green)] flex items-center justify-center text-white font-bold">
                  {testimonial.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold text-[var(--wms-text)]">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-[var(--wms-text-muted)]">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
