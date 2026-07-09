"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MATERIALS } from "@/lib/constants";
import { MaterialCard } from "@/components/ui/MaterialCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function MaterialsPreview() {
  const preview = MATERIALS.slice(0, 6);

  return (
    <section className="py-24 bg-cream relative overflow-hidden" aria-labelledby="materials-preview-heading">
      <div className="absolute inset-0 opacity-[0.04] section-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="What We Buy"
          title="Scrap"
          highlight="Materials"
          subtitle="We purchase all kinds of scrap materials at the best market prices. Doorstep collection across Chennai."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {preview.map((material, i) => (
            <MaterialCard key={material.id} material={material} index={i} />
          ))}
        </div>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/materials"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold-gradient text-charcoal font-bold text-base hover:shadow-gold-lg hover:scale-105 transition-all duration-200 shadow-gold"
            >
              View All {MATERIALS.length} Materials
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
