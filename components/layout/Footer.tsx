import Link from "next/link";
import { Phone, MapPin, Clock, Recycle, MessageCircle, Mail } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hello SM Traders, I would like to enquire about scrap pickup.")}`;

  return (
    <footer className="bg-green-dark text-white" aria-label="Site footer">
      {/* Top wave */}
      <div className="h-1 bg-gold-gradient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold">
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-xl text-white">SM TRADERS</p>
                <p className="text-amber-300 text-sm">{BUSINESS_INFO.tamilName}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-sm mb-6">
              Chennai&apos;s trusted scrap purchasing company offering doorstep collection,
              transparent weighing, and instant cash payments for all kinds of scrap materials.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/50 text-amber-300 hover:bg-amber-400/10 text-sm font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS_INFO.phone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-600/80 hover:bg-green-600 text-white text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-amber-300 uppercase tracking-wider text-xs mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-amber-300 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold group-hover:w-2 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-amber-300 text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-gold group-hover:w-2 transition-all" />
                  Request Pickup
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-amber-300 uppercase tracking-wider text-xs mb-5">
              Contact Info
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <address className="text-gray-300 text-sm not-italic leading-relaxed">
                  {BUSINESS_INFO.address.line1}<br />
                  {BUSINESS_INFO.address.line2}<br />
                  {BUSINESS_INFO.address.city}<br />
                  {BUSINESS_INFO.address.state}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="text-gray-300 hover:text-amber-300 text-sm transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="text-gray-300 text-sm">{BUSINESS_INFO.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Mon–Sat: 8:00 AM – 7:00 PM</p>
                  <p>Sun: 9:00 AM – 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 rounded-2xl overflow-hidden border border-white/10 h-48 bg-green-mid/50 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-gold mx-auto mb-2" />
            <p className="text-gray-300 text-sm">No. 398, Adhithiravidar Colony, Kannampalayam, Chennai – 600052</p>
            <a
              href="https://maps.google.com/?q=Kannampalayam+Chennai+600052"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 text-sm mt-1 inline-block underline"
            >
              View on Google Maps →
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center sm:text-left">
            © {currentYear} SM TRADERS. All rights reserved. | Chennai, Tamil Nadu, India
          </p>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Recycle className="w-4 h-4 text-gold" />
            <span>Eco-friendly Recycling Since 2014</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
