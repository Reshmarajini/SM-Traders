"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/constants";

interface GalleryItem {
  id: string;
  emoji: string;
  title: string;
  category: string;
  bg: string;
  desc: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: "1", emoji: "🔩", title: "Steel Scrap Collection", category: "Household Scrap", bg: "from-slate-500 to-slate-700", desc: "Household steel and iron items ready for pickup" },
  { id: "2", emoji: "♻️", title: "Plastic Recycling", category: "Recycling", bg: "from-green-500 to-green-700", desc: "Various plastic materials sorted for recycling" },
  { id: "3", emoji: "🚛", title: "Collection Vehicle", category: "Collection Vehicles", bg: "from-blue-500 to-blue-700", desc: "Our dedicated pickup vehicle in service" },
  { id: "4", emoji: "🏭", title: "Industrial Metal Scrap", category: "Industrial Scrap", bg: "from-gray-600 to-gray-800", desc: "Heavy industrial metal scrap at our warehouse" },
  { id: "5", emoji: "📦", title: "Cardboard Collection", category: "Household Scrap", bg: "from-amber-500 to-amber-700", desc: "Bulk cardboard and carton boxes collected" },
  { id: "6", emoji: "🏗️", title: "Warehouse View", category: "Warehouse", bg: "from-indigo-500 to-indigo-700", desc: "Our sorting and processing warehouse" },
  { id: "7", emoji: "⚙️", title: "Machine Parts", category: "Industrial Scrap", bg: "from-zinc-500 to-zinc-700", desc: "Old industrial machine parts and components" },
  { id: "8", emoji: "🥫", title: "Aluminium Cans", category: "Recycling", bg: "from-sky-500 to-sky-700", desc: "Aluminium cans sorted and ready for recycling" },
  { id: "9", emoji: "🔌", title: "Copper Wire Bundles", category: "Industrial Scrap", bg: "from-orange-500 to-orange-700", desc: "Copper wire and cables collected from sites" },
  { id: "10", emoji: "📥", title: "Loading Operations", category: "Loading & Unloading", bg: "from-red-500 to-red-700", desc: "Team loading scrap for transportation" },
  { id: "11", emoji: "🏠", title: "Home Pickup Service", category: "Household Scrap", bg: "from-teal-500 to-teal-700", desc: "Doorstep collection from residential areas" },
  { id: "12", emoji: "🚚", title: "Fleet Ready", category: "Collection Vehicles", bg: "from-purple-500 to-purple-700", desc: "Our vehicles ready for large-scale pickups" },
  { id: "13", emoji: "⚖️", title: "Weighing Process", category: "Loading & Unloading", bg: "from-emerald-500 to-emerald-700", desc: "Digital weighing for transparent transactions" },
  { id: "14", emoji: "🏢", title: "Commercial Collection", category: "Industrial Scrap", bg: "from-cyan-500 to-cyan-700", desc: "Commercial building scrap clearance" },
  { id: "15", emoji: "🗃️", title: "Sorting Area", category: "Warehouse", bg: "from-rose-500 to-rose-700", desc: "Material sorting area in our facility" },
  { id: "16", emoji: "🌿", title: "Eco Recycling", category: "Recycling", bg: "from-lime-600 to-lime-800", desc: "Eco-friendly recycling operations underway" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = GALLERY_ITEMS.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-green-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 section-pattern" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gold/20 blur-3xl pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold/20 text-amber-300 border border-gold/30 mb-4"
          >
            Our Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4"
          >
            Our <span className="text-gradient-gold">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto"
          >
            A glimpse into our operations — from doorstep pickups to warehouse processing and eco-friendly recycling.
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white border-b border-gray-100 sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 flex-wrap justify-center">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gold-gradient text-charcoal shadow-gold"
                    : "bg-gray-100 text-gray-600 hover:bg-amber-50 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => setLightboxItem(item)}
                  className={`relative rounded-2xl overflow-hidden cursor-pointer group bg-gradient-to-br ${item.bg} ${
                    i % 7 === 0 || i % 7 === 4 ? "row-span-2" : ""
                  }`}
                  style={{ minHeight: i % 7 === 0 || i % 7 === 4 ? "320px" : "160px" }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`${i % 7 === 0 || i % 7 === 4 ? "text-7xl" : "text-5xl"} drop-shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {item.emoji}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex flex-col items-center justify-end p-4">
                    <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-center">
                      <ZoomIn className="w-6 h-6 text-white mx-auto mb-1" />
                      <p className="text-white text-xs font-medium">{item.title}</p>
                    </div>
                  </div>
                  {/* Category tag */}
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-xs backdrop-blur-sm font-medium">
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg rounded-3xl overflow-hidden bg-gradient-to-br ${lightboxItem.bg}`}
              style={{ minHeight: "400px" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[120px] drop-shadow-2xl">{lightboxItem.emoji}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <span className="px-3 py-1 rounded-full bg-gold/80 text-charcoal text-xs font-semibold mb-2 inline-block">
                  {lightboxItem.category}
                </span>
                <h3 className="text-white font-bold text-xl">{lightboxItem.title}</h3>
                <p className="text-gray-300 text-sm">{lightboxItem.desc}</p>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
