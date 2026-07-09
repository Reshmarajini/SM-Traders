"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import type { Material } from "@/types";
import { BUSINESS_INFO } from "@/lib/constants";

interface MaterialCardProps {
  material: Material;
  index?: number;
  variant?: "grid" | "full";
}

export function MaterialCard({ material, index = 0, variant = "grid" }: MaterialCardProps) {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello SM Traders, I would like to sell ${material.name}. Please advise on current rates and pickup.`
  )}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-2xl shadow-md hover:shadow-gold-lg transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col"
    >
      {/* Emoji / Icon Area */}
      <div
        className={`relative h-40 bg-gradient-to-br ${material.color} flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[length:20px_20px]" />
        <span className="text-6xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
          {material.emoji}
        </span>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 rounded-full bg-white/20 text-white text-xs font-medium backdrop-blur-sm">
            {material.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-charcoal mb-2 group-hover:text-gold transition-colors">
          {material.name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
          {material.description}
        </p>

        {variant === "full" && (
          <ul className="flex flex-col gap-1.5 mb-4">
            {material.features.map((feat) => (
              <li key={feat} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />
                {feat}
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-2 mt-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-gold text-gold hover:bg-gold hover:text-white font-semibold text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            Call
          </a>
        </div>
      </div>
    </motion.article>
  );
}
