"use client";

import { motion } from "framer-motion";
import { Zap, DollarSign, ShieldCheck, Clock, Truck, Leaf } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const features = [
  { icon: <Zap className="w-7 h-7" />, title: "Instant Payment", desc: "Cash on the spot right after weighing. Zero waiting time.", color: "text-amber-500", bg: "bg-amber-50" },
  { icon: <DollarSign className="w-7 h-7" />, title: "Best Price Guaranteed", desc: "We offer the best market rates for all scrap categories.", color: "text-green-600", bg: "bg-green-50" },
  { icon: <ShieldCheck className="w-7 h-7" />, title: "Trusted Service", desc: "Verified, honest, and professional team with over 10 years of experience.", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: <Clock className="w-7 h-7" />, title: "Fast Pickup", desc: "Same-day or next-day pickup available across Chennai.", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: <Truck className="w-7 h-7" />, title: "Doorstep Collection", desc: "We come to you — no transportation hassle for customers.", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: <Leaf className="w-7 h-7" />, title: "Eco-Friendly Recycling", desc: "Responsibly recycling all materials, keeping Chennai green.", color: "text-teal-600", bg: "bg-teal-50" },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-green-dark relative overflow-hidden" aria-labelledby="why-us-heading">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5 section-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Why SM TRADERS"
          title="Why Choose"
          highlight="Us?"
          subtitle="We set ourselves apart by offering the most transparent, reliable, and customer-friendly scrap purchasing experience in Chennai."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-dark rounded-2xl p-6 border border-white/10 hover:border-gold/40 hover:shadow-gold transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-xl ${feat.bg} flex items-center justify-center mb-5 ${feat.color}`}
              >
                {feat.icon}
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{feat.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
