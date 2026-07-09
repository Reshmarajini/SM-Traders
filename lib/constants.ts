import type { Material, Testimonial, FAQ, Stat, Step } from "@/types";

export const BUSINESS_INFO = {
  name: "SM TRADERS",
  tamilName: "எஸ். எம் டிரேடர்ஸ்",
  tagline: "All Kinds of Scrap Materials Purchased",
  phone: "+91 89400 52727",
  phoneRaw: "+918940052727",
  whatsappNumber: "918940052727",
  address: {
    line1: "No. 398, Adhithiravidar Colony,",
    line2: "Kannampalayam,",
    city: "Chennai – 600052",
    state: "Tamil Nadu, India",
  },
  businessHours: {
    weekdays: "Monday – Saturday: 8:00 AM – 7:00 PM",
    sunday: "Sunday: 9:00 AM – 2:00 PM",
  },
  email: "smtraders@gmail.com",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.3!2d80.2!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Materials", href: "/materials" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const MATERIALS: Material[] = [
  {
    id: "iron-scrap",
    name: "Iron Scrap",
    description:
      "We purchase all types of iron scrap including old machinery parts, structural iron, and household iron items at the best market rates.",
    features: ["Old machinery parts", "Structural iron", "MS scrap", "Cast iron"],
    category: "Metal",
    emoji: "⚙️",
    color: "from-slate-600 to-slate-800",
  },
  {
    id: "steel-scrap",
    name: "Steel Scrap",
    description:
      "High-value steel scrap collection including stainless steel, mild steel, and alloy steel. Instant payment guaranteed.",
    features: ["Stainless steel", "Mild steel", "Alloy steel", "Steel pipes"],
    category: "Metal",
    emoji: "🔩",
    color: "from-gray-600 to-gray-800",
  },
  {
    id: "aluminium-cans",
    name: "Aluminium Cans",
    description:
      "Aluminium beverage cans, utensils, and sheet aluminium purchased at premium rates. Clean and lightweight recycling.",
    features: ["Beverage cans", "Aluminium utensils", "Sheet aluminium", "Extrusions"],
    category: "Metal",
    emoji: "🥫",
    color: "from-blue-500 to-blue-700",
  },
  {
    id: "copper-wire",
    name: "Copper Wire",
    description:
      "Premium rates for copper wire, cables, and copper scrap. One of the highest-value recyclable metals we purchase.",
    features: ["Electrical copper wire", "Copper cables", "Copper pipes", "Mixed copper"],
    category: "Metal",
    emoji: "🔌",
    color: "from-orange-500 to-orange-700",
  },
  {
    id: "brass-scrap",
    name: "Brass Scrap",
    description:
      "Brass fittings, valves, and mixed brass scrap purchased at excellent market prices with immediate cash payment.",
    features: ["Brass fittings", "Brass valves", "Mixed brass", "Brass utensils"],
    category: "Metal",
    emoji: "🔑",
    color: "from-yellow-600 to-yellow-800",
  },
  {
    id: "plastic-scrap",
    name: "Plastic Scrap",
    description:
      "All types of plastic scrap including HDPE, LDPE, PET, and PP plastics. Eco-friendly disposal with cash payment.",
    features: ["HDPE plastic", "PET bottles", "PP plastic", "Mixed plastics"],
    category: "Plastic",
    emoji: "♻️",
    color: "from-green-500 to-green-700",
  },
  {
    id: "pvc-pipes",
    name: "PVC Pipes",
    description:
      "Old and broken PVC pipes, fittings, and PVC waste purchased. We accept all sizes and conditions.",
    features: ["PVC pipes", "PVC fittings", "PVC sheets", "PVC waste"],
    category: "Plastic",
    emoji: "🔧",
    color: "from-teal-500 to-teal-700",
  },
  {
    id: "glass-bottles",
    name: "Glass Bottles",
    description:
      "Glass bottles, jars, and glass scrap collection with doorstep pickup. Clean recycling with fair pricing.",
    features: ["Glass bottles", "Glass jars", "Mixed glass", "Broken glass"],
    category: "Glass",
    emoji: "🫙",
    color: "from-cyan-500 to-cyan-700",
  },
  {
    id: "carton-boxes",
    name: "Carton Boxes",
    description:
      "Used cardboard boxes, packaging material, and paper waste purchased in bulk with competitive rates.",
    features: ["Cardboard boxes", "Packing material", "Paper waste", "Corrugated sheets"],
    category: "Paper",
    emoji: "📦",
    color: "from-amber-500 to-amber-700",
  },
  {
    id: "coconut-shell",
    name: "Coconut Shell",
    description:
      "Dry coconut shells purchased for eco-friendly recycling into activated carbon and other valuable products.",
    features: ["Dry shells", "Bulk quantity", "Farm collection", "Industrial grade"],
    category: "Organic",
    emoji: "🥥",
    color: "from-brown-500 to-amber-800",
  },
  {
    id: "milk-covers",
    name: "Milk Covers",
    description:
      "LDPE milk pouch covers and plastic film collected and recycled responsibly. Help keep Chennai clean.",
    features: ["LDPE pouches", "Milk covers", "Plastic film", "Polythene bags"],
    category: "Plastic",
    emoji: "🥛",
    color: "from-indigo-400 to-indigo-600",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    location: "Porur, Chennai",
    rating: 5,
    text: "Excellent service! They came to my house within 2 hours of calling. Paid instantly in cash and gave me a very fair price for my old iron and steel. Highly recommended!",
    avatar: "RK",
  },
  {
    id: "2",
    name: "Priya Sundarajan",
    location: "Tambaram, Chennai",
    rating: 5,
    text: "I was impressed by their professionalism. They weighed everything transparently and paid me on the spot. Much better rate than other buyers in the area.",
    avatar: "PS",
  },
  {
    id: "3",
    name: "Mohammed Irfan",
    location: "Ambattur, Chennai",
    rating: 5,
    text: "SM Traders collected all my factory scrap — steel, copper wires, aluminium — in one trip. Fast, reliable and honest. Will definitely use them again.",
    avatar: "MI",
  },
  {
    id: "4",
    name: "Lakshmi Devi",
    location: "Pallavaram, Chennai",
    rating: 5,
    text: "Called them for old newspaper and cardboard. They came the same day, weighed properly, and paid cash. Very polite staff. Thank you SM Traders!",
    avatar: "LD",
  },
  {
    id: "5",
    name: "Suresh Babu",
    location: "Chrompet, Chennai",
    rating: 5,
    text: "Best scrap dealer in Chennai! Competitive rates, instant payment, doorstep collection. I have been using their service for over 2 years now.",
    avatar: "SB",
  },
];

export const FAQS: FAQ[] = [
  {
    question: "What areas do you service in Chennai?",
    answer:
      "We service all major areas in Chennai including Porur, Tambaram, Ambattur, Pallavaram, Chrompet, Kannampalayam, Velachery, Anna Nagar, T Nagar, Adyar, and surrounding areas. Contact us to confirm availability in your area.",
  },
  {
    question: "How do I schedule a pickup?",
    answer:
      "Simply call us at +91 89400 52727 or WhatsApp us. You can also fill out the contact form on our website. We will schedule a pickup at your convenience, usually within the same day or next day.",
  },
  {
    question: "How is payment made?",
    answer:
      "We pay in cash immediately after weighing the scrap. No waiting, no cheques, no delays — you receive your payment on the spot before we leave.",
  },
  {
    question: "What types of materials do you purchase?",
    answer:
      "We purchase all kinds of scrap including Iron, Steel, Aluminium, Copper, Brass, Plastic (all types), PVC pipes, Glass bottles, Carton boxes, Coconut shells, Milk covers, and more. If you are unsure, just call us — we likely purchase it.",
  },
  {
    question: "Is there a minimum quantity requirement?",
    answer:
      "No, there is no minimum quantity requirement. We accept even small amounts of scrap. However, for very small quantities, we may combine with other nearby pickups to make the trip efficient.",
  },
  {
    question: "How is the price determined?",
    answer:
      "Prices are based on current market rates for each type of scrap metal or material. We use calibrated weighing scales and provide transparent, fair pricing. You will always know exactly how much you are being paid and why.",
  },
  {
    question: "Do you handle industrial and commercial scrap?",
    answer:
      "Yes! We handle household, industrial, and commercial scrap collection. For large volumes, we can arrange dedicated trucks and multiple pickups. Contact us to discuss your requirements.",
  },
];

export const STATS: Stat[] = [
  { label: "Happy Customers", value: 5000, suffix: "+", icon: "😊" },
  { label: "Successful Pickups", value: 12000, suffix: "+", icon: "🚛" },
  { label: "Scrap Categories", value: 11, suffix: "+", icon: "♻️" },
  { label: "Years of Experience", value: 10, suffix: "+", icon: "⭐" },
];

export const HOW_IT_WORKS: Step[] = [
  {
    step: 1,
    title: "Contact Us",
    description:
      "Call us or send a WhatsApp message with details about your scrap material and preferred pickup time.",
    icon: "📞",
  },
  {
    step: 2,
    title: "Schedule Pickup",
    description:
      "We confirm your appointment and send our team to your location at the scheduled time.",
    icon: "📅",
  },
  {
    step: 3,
    title: "Material Weighing",
    description:
      "Our team weighs the scrap using calibrated digital scales ensuring complete transparency.",
    icon: "⚖️",
  },
  {
    step: 4,
    title: "Instant Payment",
    description:
      "Receive immediate cash payment on the spot. No waiting, no delays — guaranteed!",
    icon: "💰",
  },
];

export const MATERIAL_TYPES_FOR_FORM = [
  "Iron Scrap",
  "Steel Scrap",
  "Aluminium Cans",
  "Copper Wire",
  "Brass Scrap",
  "Plastic Scrap",
  "PVC Pipes",
  "Glass Bottles",
  "Carton Boxes",
  "Coconut Shell",
  "Milk Covers",
  "Mixed / Multiple Types",
  "Other",
];

export const GALLERY_CATEGORIES = [
  "All",
  "Household Scrap",
  "Industrial Scrap",
  "Collection Vehicles",
  "Warehouse",
  "Recycling",
  "Loading & Unloading",
];
