"use client";

import { TESTIMONIALS } from "@/lib/constants";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden" aria-labelledby="testimonials-heading">
      <div className="absolute inset-0 opacity-[0.04] section-pattern" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Customer Reviews"
          title="What Our"
          highlight="Customers Say"
          subtitle="Trusted by thousands of households and businesses across Chennai. Here's what they have to say."
        />
        <TestimonialSlider testimonials={TESTIMONIALS} />
      </div>
    </section>
  );
}
