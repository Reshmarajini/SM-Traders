import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long"),
  mobileNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  location: z
    .string()
    .min(3, "Please enter your location")
    .max(200, "Location too long"),
  materialType: z.string().min(1, "Please select a material type"),
  approximateWeight: z
    .string()
    .min(1, "Please enter approximate weight"),
  preferredPickupDate: z.string().optional(),
  message: z.string().max(500, "Message too long").optional(),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
