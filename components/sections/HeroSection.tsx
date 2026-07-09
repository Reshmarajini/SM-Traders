"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Truck, CheckCircle, TrendingUp } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export function HeroSection() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello SM Traders, I would like to request a scrap pickup. Please contact me."
  )}`;

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Dark green gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-dark via-green-mid to-charcoal" />

      {/* Animated mesh pattern */}
      <div className="absolute inset-0 opacity-10 section-pattern" />

      {/* Floating decorative orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-80 h-80 rounded-full bg-gold/20 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-green-light/20 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-0 w-48 h-48 rounded-full bg-gold/10 blur-2xl pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-gold/30 text-amber-300 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Chennai&apos;s Trusted Scrap Purchaser
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-black text-white mb-3 tracking-tight leading-none"
        >
          SM{" "}
          <span className="text-gradient-gold">TRADERS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-amber-200/80 text-base sm:text-lg mb-2 font-medium"
        >
          {BUSINESS_INFO.tamilName}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-light mb-10"
        >
          {BUSINESS_INFO.tagline}
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {[
            { icon: <TrendingUp className="w-4 h-4" />, label: "Instant Payment" },
            { icon: <Truck className="w-4 h-4" />, label: "Doorstep Pickup" },
            { icon: <CheckCircle className="w-4 h-4" />, label: "Best Market Price" },
          ].map((badge) => (
            <span
              key={badge.label}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-gold/25 text-amber-200 text-sm font-medium"
            >
              <span className="text-gold">{badge.icon}</span>
              {badge.label}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            id="hero-call-btn"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-gold-gradient text-charcoal font-bold text-base hover:shadow-gold-lg hover:scale-105 transition-all duration-200 shadow-gold min-w-44 justify-center"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-whatsapp-btn"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold text-base hover:scale-105 transition-all duration-200 shadow-lg min-w-44 justify-center"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
          <a
            href="/contact"
            id="hero-pickup-btn"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/30 text-white hover:bg-white/10 font-bold text-base hover:scale-105 transition-all duration-200 min-w-44 justify-center"
          >
            <Truck className="w-5 h-5" />
            Request Pickup
          </a>
        </motion.div>

        {/* Phone display */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-gray-400 text-sm"
        >
          📞{" "}
          <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-amber-300 hover:text-amber-200 font-semibold">
            {BUSINESS_INFO.phone}
          </a>{" "}
          · {BUSINESS_INFO.address.city}
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
