import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsAppMessage(data: {
  fullName: string;
  mobileNumber: string;
  location: string;
  materialType: string;
  approximateWeight: string;
  preferredPickupDate?: string;
  message?: string;
}): string {
  const lines = [
    "Hello SM Traders,",
    "",
    "I would like to request a scrap pickup.",
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.mobileNumber}`,
    `Location: ${data.location}`,
    `Material: ${data.materialType}`,
    `Approximate Weight: ${data.approximateWeight}`,
    `Preferred Pickup Date: ${data.preferredPickupDate || "Flexible"}`,
    `Message: ${data.message || "N/A"}`,
    "",
    "Please contact me regarding this pickup request.",
    "",
    "Thank you.",
  ];
  return lines.join("\n");
}

export function openWhatsApp(message: string, number: string): boolean {
  try {
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${number}?text=${encoded}`;
    window.open(url, "_blank");
    return true;
  } catch {
    return false;
  }
}
