"use client";

import { motion } from "framer-motion";
import { Home, Factory, Building2, Leaf, Truck, Wallet } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const services = [
  { icon: <Home className="w-6 h-6" />, title: "Household Scrap Collection", desc: "We collect old appliances, furniture, and household scrap from your doorstep." },
  { icon: <Factory className="w-6 h-6" />, title: "Industrial Scrap Collection", desc: "Bulk industrial metal and machinery scrap handled with dedicated transport." },
  { icon: <Building2 className="w-6 h-6" />, title: "Commercial Scrap Collection", desc: "Office and commercial waste including paper, cardboard and packaging." },
  { icon: <Leaf className="w-6 h-6" />, title: "Eco-Friendly Recycling", desc: "All collected materials are recycled responsibly, contributing to a greener Chennai." },
  { icon: <Truck className="w-6 h-6" />, title: "Doorstep Pickup", desc: "No need to travel — we come to your location at a time that suits you." },
  { icon: <Wallet className="w-6 h-6" />, title: "Instant Payment", desc: "Receive cash immediately after weighing. No waiting, no delays, guaranteed." },
];

export function AboutSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" aria-labelledby="about-heading">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03] section-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-100 text-amber-700 border border-amber-200 mb-4">
              Who We Are
            </span>
            <h2 id="about-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
              Chennai&apos;s Most{" "}
              <span className="text-gradient-gold">Trusted</span>
              {" "}Scrap Buyer
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              SM TRADERS has been serving Chennai for over a decade, providing reliable and transparent 
              scrap purchasing services to households, businesses, and industries. We believe in fair 
              pricing, honest dealings, and prompt service.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Located at Kannampalayam, Chennai, our experienced team handles all types of scrap 
              materials — from small household collections to large industrial scrap — with the same 
              dedication and professionalism.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-3xl font-black text-gradient-gold">10+</p>
                <p className="text-gray-500 text-sm">Years of Trust</p>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center">
                <p className="text-3xl font-black text-gradient-gold">5000+</p>
                <p className="text-gray-500 text-sm">Happy Customers</p>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="text-center">
                <p className="text-3xl font-black text-gradient-gold">11+</p>
                <p className="text-gray-500 text-sm">Material Types</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Service cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-5 rounded-2xl bg-cream border border-amber-100 hover:border-gold/40 hover:shadow-gold transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gold/10 group-hover:bg-gold-gradient flex items-center justify-center mb-3 text-gold group-hover:text-white transition-all duration-300">
                  {svc.icon}
                </div>
                <h3 className="font-semibold text-charcoal text-sm mb-1">{svc.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
