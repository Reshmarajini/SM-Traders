import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smtraders.in"),
  title: {
    default: "SM TRADERS – All Kinds of Scrap Materials Purchased | Chennai",
    template: "%s | SM TRADERS Chennai",
  },
  description:
    "SM TRADERS is Chennai's trusted scrap purchasing company. We buy all kinds of scrap including iron, steel, aluminium, copper, brass, plastic, and more. Doorstep pickup, instant payment, best market price. Call +91 89400 52727.",
  keywords: [
    "scrap dealers Chennai",
    "buy scrap Chennai",
    "iron scrap buyer",
    "steel scrap dealer",
    "copper scrap Chennai",
    "aluminium scrap buyer",
    "scrap purchase Kannampalayam",
    "scrap pickup Chennai",
    "SM Traders",
    "waste management Chennai",
  ],
  authors: [{ name: "SM TRADERS" }],
  creator: "SM TRADERS",
  publisher: "SM TRADERS",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://smtraders.in",
    siteName: "SM TRADERS",
    title: "SM TRADERS – All Kinds of Scrap Materials Purchased | Chennai",
    description:
      "Chennai's trusted scrap purchasing company. Iron, steel, aluminium, copper, brass & more. Doorstep pickup • Instant payment • Best market price.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SM TRADERS – Scrap Material Purchasers, Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SM TRADERS – Scrap Material Purchasers, Chennai",
    description:
      "Doorstep scrap pickup with instant cash payment. All kinds of scrap materials purchased across Chennai.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SM TRADERS",
  alternateName: "எஸ். எம் டிரேடர்ஸ்",
  description:
    "SM TRADERS is a scrap purchasing company in Chennai that buys all kinds of scrap materials including iron, steel, aluminium, copper, brass, plastic and more.",
  url: "https://smtraders.in",
  telephone: "+918940052727",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 398, Adhithiravidar Colony, Kannampalayam",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600052",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.0827,
    longitude: 80.2707,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  priceRange: "₹₹",
  paymentAccepted: "Cash",
  currenciesAccepted: "INR",
  areaServed: {
    "@type": "City",
    name: "Chennai",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Scrap Materials Purchased",
    itemListElement: [
      "Iron Scrap", "Steel Scrap", "Aluminium Cans", "Copper Wire", "Brass Scrap",
      "Plastic Scrap", "PVC Pipes", "Glass Bottles", "Carton Boxes", "Coconut Shell", "Milk Covers"
    ].map((item) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: item },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-cream">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
