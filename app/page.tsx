import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { MaterialsPreview } from "@/components/sections/MaterialsPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "SM TRADERS – Scrap Material Purchasers | Chennai",
  description:
    "SM TRADERS buys all kinds of scrap materials in Chennai. Iron, steel, aluminium, copper, brass, plastic & more. Doorstep pickup, instant payment, best market price. Call +91 89400 52727.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyChooseUs />
      <MaterialsPreview />
      <HowItWorks />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
