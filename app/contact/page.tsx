"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  AlertCircle,
  User,
  Weight,
  Calendar,
  MessageSquare,
  Navigation,
  Package,
} from "lucide-react";
import { contactFormSchema, type ContactFormSchema } from "@/lib/schema";
import { BUSINESS_INFO, MATERIAL_TYPES_FOR_FORM } from "@/lib/constants";
import { generateWhatsAppMessage, openWhatsApp } from "@/lib/utils";

type SubmitStatus = "idle" | "success" | "fallback";

export default function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    const message = generateWhatsAppMessage(data);
    const opened = openWhatsApp(message, BUSINESS_INFO.whatsappNumber);
    if (opened) {
      setSubmitStatus("success");
      reset();
    } else {
      setSubmitStatus("fallback");
    }
  };

  const fieldClass = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-charcoal bg-white outline-none transition-all ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20"
    }`;

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-green-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 section-pattern" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 right-10 w-72 h-72 rounded-full bg-gold/20 blur-3xl pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold/20 text-amber-300 border border-gold/30 mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4"
          >
            Contact <span className="text-gradient-gold">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto"
          >
            Ready to sell your scrap? Fill out the form and we&apos;ll send a WhatsApp message with your 
            pickup details. Or call us directly!
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left: Info Panel */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Quick contact cards */}
              <motion.a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-amber-100 hover:border-gold/50 hover:shadow-gold transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Call Now</p>
                  <p className="font-bold text-charcoal text-lg">{BUSINESS_INFO.phone}</p>
                </div>
              </motion.a>

              <motion.a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-green-100 hover:border-green-400/50 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">WhatsApp</p>
                  <p className="font-bold text-charcoal text-lg">{BUSINESS_INFO.phone}</p>
                </div>
              </motion.a>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Address</p>
                  <address className="not-italic text-charcoal text-sm leading-relaxed font-medium">
                    {BUSINESS_INFO.address.line1}<br />
                    {BUSINESS_INFO.address.line2}<br />
                    {BUSINESS_INFO.address.city}<br />
                    {BUSINESS_INFO.address.state}
                  </address>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Business Hours</p>
                  <p className="text-charcoal text-sm font-medium">Mon–Sat: 8:00 AM – 7:00 PM</p>
                  <p className="text-charcoal text-sm font-medium">Sunday: 9:00 AM – 2:00 PM</p>
                </div>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl overflow-hidden border border-gray-200 h-48 bg-green-dark flex flex-col items-center justify-center text-center p-6"
              >
                <MapPin className="w-8 h-8 text-gold mb-2" />
                <p className="text-gray-300 text-sm mb-2">Kannampalayam, Chennai 600052</p>
                <a
                  href="https://maps.google.com/?q=Kannampalayam+Chennai+600052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-amber-300 hover:text-amber-200 text-sm underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </motion.div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8 sm:p-10">
                <h2 className="text-2xl font-bold text-charcoal mb-2">Request a Pickup</h2>
                <p className="text-gray-500 text-sm mb-8">
                  Fill out the form below. Clicking &quot;Send via WhatsApp&quot; will open WhatsApp with a 
                  pre-filled message for SM TRADERS.
                </p>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200 mb-6"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-green-800 text-sm">WhatsApp Opened!</p>
                      <p className="text-green-700 text-xs mt-0.5">
                        Your pickup request has been prepared. Please send the message in WhatsApp to complete your request.
                      </p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === "fallback" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6"
                  >
                    <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-amber-800 text-sm">Unable to open WhatsApp</p>
                      <p className="text-amber-700 text-xs mt-0.5">
                        Please call us directly at{" "}
                        <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="font-bold underline">
                          {BUSINESS_INFO.phone}
                        </a>{" "}
                        to schedule your pickup.
                      </p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-semibold text-charcoal mb-1.5">
                      <User className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      {...register("fullName")}
                      className={fieldClass(!!errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="mobileNumber" className="block text-sm font-semibold text-charcoal mb-1.5">
                      <Phone className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium">+91</span>
                      <input
                        id="mobileNumber"
                        type="tel"
                        placeholder="9876543210"
                        {...register("mobileNumber")}
                        className={`${fieldClass(!!errors.mobileNumber)} pl-12`}
                      />
                    </div>
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-500">{errors.mobileNumber.message}</p>
                    )}
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="location" className="block text-sm font-semibold text-charcoal mb-1.5">
                      <Navigation className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                      Pickup Location <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="location"
                      type="text"
                      placeholder="Street, Area, Chennai"
                      {...register("location")}
                      className={fieldClass(!!errors.location)}
                    />
                    {errors.location && (
                      <p className="mt-1 text-xs text-red-500">{errors.location.message}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Material Type */}
                    <div>
                      <label htmlFor="materialType" className="block text-sm font-semibold text-charcoal mb-1.5">
                        <Package className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                        Material Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="materialType"
                        {...register("materialType")}
                        className={fieldClass(!!errors.materialType)}
                      >
                        <option value="">Select material...</option>
                        {MATERIAL_TYPES_FOR_FORM.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                      {errors.materialType && (
                        <p className="mt-1 text-xs text-red-500">{errors.materialType.message}</p>
                      )}
                    </div>

                    {/* Approximate Weight */}
                    <div>
                      <label htmlFor="approximateWeight" className="block text-sm font-semibold text-charcoal mb-1.5">
                        <Weight className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                        Approx. Weight <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="approximateWeight"
                        type="text"
                        placeholder="e.g. 50 kg, 2 tonnes"
                        {...register("approximateWeight")}
                        className={fieldClass(!!errors.approximateWeight)}
                      />
                      {errors.approximateWeight && (
                        <p className="mt-1 text-xs text-red-500">{errors.approximateWeight.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Pickup Date */}
                  <div>
                    <label htmlFor="preferredPickupDate" className="block text-sm font-semibold text-charcoal mb-1.5">
                      <Calendar className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                      Preferred Pickup Date <span className="text-gray-400 text-xs font-normal">(Optional)</span>
                    </label>
                    <input
                      id="preferredPickupDate"
                      type="date"
                      {...register("preferredPickupDate")}
                      className={fieldClass(false)}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-1.5">
                      <MessageSquare className="w-3.5 h-3.5 inline mr-1.5 text-gold" />
                      Additional Message <span className="text-gray-400 text-xs font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Any additional information about your scrap..."
                      {...register("message")}
                      className={`${fieldClass(!!errors.message)} resize-none`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={isSubmitting}
                      className="flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-base transition-all hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <MessageCircle className="w-5 h-5" />
                      )}
                      {isSubmitting ? "Preparing..." : "Send via WhatsApp"}
                    </button>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      id="contact-call-btn"
                      className="flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl border-2 border-gold text-gold hover:bg-gold hover:text-white font-bold text-base transition-all"
                    >
                      <Phone className="w-5 h-5" />
                      Call Now
                    </a>
                  </div>

                  <p className="text-xs text-gray-400 text-center">
                    <Send className="w-3 h-3 inline mr-1" />
                    This will open WhatsApp with a pre-filled message. No data is stored.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
