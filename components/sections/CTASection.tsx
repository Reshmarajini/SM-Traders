"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Truck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export function CTASection() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello SM Traders, I would like to request a scrap pickup. Please contact me."
  )}`;

  return (
    <section className="py-24 bg-green-dark relative overflow-hidden" aria-label="Call to action">
      {/* Decorative orb */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/20 blur-3xl pointer-events-none"
      />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold/20 text-amber-300 border border-gold/30 mb-6">
            Ready to Get Paid?
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
            Schedule Your{" "}
            <span className="text-gradient-gold">Free Pickup</span>
            {" "}Today
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop letting scrap pile up. Call us or WhatsApp now and get instant cash for your scrap 
            materials. Doorstep collection at your convenience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              id="cta-call-btn"
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-gold-gradient text-charcoal font-bold text-lg hover:shadow-gold-lg hover:scale-105 transition-all duration-200 shadow-gold min-w-52 justify-center"
            >
              <Phone className="w-6 h-6" />
              {BUSINESS_INFO.phone}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp-btn"
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg hover:scale-105 transition-all duration-200 shadow-lg min-w-52 justify-center"
            >
              <MessageCircle className="w-6 h-6" />
              WhatsApp Us
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
            <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-gold" /> Doorstep Pickup</span>
            <span className="flex items-center gap-2">💰 Instant Cash Payment</span>
            <span className="flex items-center gap-2">⚖️ Transparent Weighing</span>
            <span className="flex items-center gap-2">📍 All Chennai Areas</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
