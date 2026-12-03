import { DoctorProfile } from "@/types";

export const DOCTORS: DoctorProfile[] = [
  {
    slug: "dr-adrian-cole",
    name: "Dr. Adrian Cole",
    focus: "General Dentistry",
    shortBio:
      "Focused on calm, thorough routine care and clear communication so every patient feels informed and at ease.",
    approach:
      "Dr. Cole believes great dental care starts with listening. He takes time to explain findings clearly and works with patients to build practical, sustainable oral health routines.",
    image: "/images/doctors/dr-adrian-cole.webp",
    imageAlt:
      "Portrait of Dr. Adrian Cole, General Dentistry, in a crisp white clinical coat",
    serviceSlugs: [
      "dental-examination",
      "professional-cleaning",
      "teeth-whitening",
      "dental-implants",
      "restorative-dentistry",
      "preventive-dentistry",
      "childrens-dentistry",
    ],
    availableDays: [1, 2, 3, 4, 5],
  },
  {
    slug: "dr-maya-bennett",
    name: "Dr. Maya Bennett",
    focus: "Cosmetic Dentistry",
    shortBio:
      "Dedicated to natural-looking aesthetic consultations and thoughtful smile care tailored to individual features.",
    approach:
      "Dr. Bennett approaches cosmetic consultations with restraint and precision, prioritizing enamel health and natural harmony over artificial results.",
    image: "/images/doctors/dr-maya-bennett.webp",
    imageAlt:
      "Portrait of Dr. Maya Bennett, Cosmetic Dentistry, in a crisp white clinical coat",
    serviceSlugs: ["teeth-whitening", "professional-cleaning", "orthodontics"],
    availableDays: [1, 2, 4, 5, 6],
  },
  {
    slug: "dr-ethan-morgan",
    name: "Dr. Ethan Morgan",
    focus: "Restorative Dentistry",
    shortBio:
      "Specializes in restorative and implant consultations aimed at long-term comfort, strength, and natural function.",
    approach:
      "Dr. Morgan uses visual models and plain-language explanations to help patients understand restorative options without feeling overwhelmed.",
    image: "/images/doctors/dr-ethan-morgan.webp",
    imageAlt:
      "Portrait of Dr. Ethan Morgan, Restorative Dentistry, in a crisp white clinical coat",
    serviceSlugs: [
      "dental-implants",
      "restorative-dentistry",
      "dental-examination",
    ],
    availableDays: [1, 3, 4, 5],
  },
  {
    slug: "dr-olivia-hayes",
    name: "Dr. Olivia Hayes",
    focus: "Orthodontics",
    shortBio:
      "Guides adults and younger patients through clear aligner and orthodontic consultations with clarity and care.",
    approach:
      "Dr. Hayes focuses on comfortable, well-paced alignment planning, ensuring patients understand every stage before making a decision.",
    image: "/images/doctors/dr-olivia-hayes.webp",
    imageAlt:
      "Portrait of Dr. Olivia Hayes, Orthodontics, in a crisp white clinical coat",
    serviceSlugs: ["orthodontics", "preventive-dentistry", "childrens-dentistry"],
    availableDays: [2, 3, 4, 5, 6],
  },
];

export function getDoctorBySlug(slug: string): DoctorProfile | undefined {
  return DOCTORS.find((d) => d.slug === slug);
}

export function getDoctorsForService(serviceSlug: string): DoctorProfile[] {
  return DOCTORS.filter((d) => d.serviceSlugs.includes(serviceSlug));
}
