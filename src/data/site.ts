export const SITE_CONFIG = {
  name: "AVENOR DENTAL",
  fullName: "AVENOR DENTAL — Modern Dentistry & Smile Care",
  tagline: "Exceptional care. Confident smiles.",
  supportingTagline: "Modern dentistry, centred around you.",
  domain: "https://avenor.fortpixel.com",
  timezone: "Europe/London (GMT/BST)",
  operatingHours: {
    startHour: 9,
    endHour: 17,
    lunchStartHour: 13,
    lunchEndHour: 14,
  },
  attribution: {
    label: "Designed & Developed by FortPixel",
    url: "https://fortpixel.com/",
    disclosure:
      "An independent dental website concept by FortPixel. AVENOR DENTAL is a fictional portfolio concept and does not provide actual clinical services.",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Clinic", href: "/clinic" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const CARE_PRINCIPLES = [
  {
    title: "Patient Comfort",
    description: "Calm, unhurried appointments designed around your ease.",
    icon: "Heart" as const,
  },
  {
    title: "Personalized Care",
    description: "Consultations tailored to your individual oral health goals.",
    icon: "UserCheck" as const,
  },
  {
    title: "Modern Approach",
    description: "Contemporary clinical spaces and thoughtful, current methods.",
    icon: "Sparkles" as const,
  },
  {
    title: "Clear Communication",
    description: "Plain-language explanations with zero pressure or jargon.",
    icon: "MessageCircle" as const,
  },
];

export const GENERAL_FAQS = [
  {
    question: "Is AVENOR DENTAL a real dental clinic?",
    answer:
      "No. AVENOR DENTAL is a self-initiated healthcare website concept designed and developed by FortPixel to demonstrate modern clinic branding, editorial UI/UX, and interactive appointment booking.",
  },
  {
    question: "Will my appointment booking reserve a real clinical slot?",
    answer:
      "No. The appointment booking system is an interactive portfolio demonstration. Availability is simulated locally and no personal data is transmitted or stored.",
  },
  {
    question: "Why are treatment prices not listed?",
    answer:
      "In real clinical practice, dental treatment costs depend on an individual professional assessment. This concept focuses on consultation durations and clear service explanations.",
  },
  {
    question: "Are the doctor profiles real practitioners?",
    answer:
      "No. Dr. Adrian Cole, Dr. Maya Bennett, Dr. Ethan Morgan, and Dr. Olivia Hayes are illustrative fictional profiles created for this design concept.",
  },
];
