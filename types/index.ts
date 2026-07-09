export interface Material {
  id: string;
  name: string;
  description: string;
  features: string[];
  category: string;
  emoji: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface Step {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

export interface ContactFormData {
  fullName: string;
  mobileNumber: string;
  location: string;
  materialType: string;
  approximateWeight: string;
  preferredPickupDate?: string;
  message?: string;
}
