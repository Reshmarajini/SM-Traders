"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Menu, X, Recycle } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hello SM Traders, I would like to enquire about scrap pickup.")}`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-amber-100"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="SM TRADERS Home">
              <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold group-hover:scale-105 transition-transform">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className={`font-bold text-lg tracking-tight transition-colors ${
                    isScrolled ? "text-charcoal" : "text-white"
                  }`}
                >
                  SM TRADERS
                </span>
                <span
                  className={`text-xs transition-colors ${
                    isScrolled ? "text-gold" : "text-amber-300"
                  }`}
                >
                  Scrap Purchasers
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 group ${
                        isActive
                          ? "text-gold"
                          : isScrolled
                          ? "text-charcoal hover:text-gold"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                id="navbar-call-btn"
                className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-white font-semibold text-sm transition-all duration-200 hover:shadow-gold"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="navbar-whatsapp-btn"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? "text-charcoal hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ top: "64px" }}
          >
            <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
            <div className="relative bg-white shadow-2xl rounded-b-2xl mx-4 mt-0 overflow-hidden">
              <div className="p-6 flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-4 py-3 rounded-xl font-semibold text-base transition-all ${
                        isActive
                          ? "bg-amber-50 text-gold border border-amber-200"
                          : "text-charcoal hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="border-t border-gray-100 mt-2 pt-4 flex flex-col gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    id="mobile-call-btn"
                    className="flex items-center justify-center gap-2 py-3 rounded-full border-2 border-gold text-gold font-semibold text-sm hover:bg-gold hover:text-white transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Call +91 89400 52727
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="mobile-whatsapp-btn"
                    className="flex items-center justify-center gap-2 py-3 rounded-full bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
