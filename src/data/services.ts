import { DentalService } from "@/types";

export const DENTAL_SERVICES: DentalService[] = [
  {
    slug: "dental-examination",
    name: "Dental Examination",
    shortName: "Examination",
    category: "General",
    durationMinutes: 30,
    summary:
      "A routine consultation and examination concept focused on discussing general oral health.",
    description:
      "A comprehensive, unhurried initial consultation designed to assess your overall oral health, discuss any questions you may have, and outline clear, personalized next steps.",
    consultationInvolves: [
      "A calm discussion of your general oral health goals and any areas of sensitivity.",
      "A visual examination of teeth, gums, and bite alignment in a modern treatment suite.",
      "Clear, plain-language explanation of findings and preventive care options.",
    ],
    image: "/images/services/examination.webp",
    imageAlt:
      "Dentist performing a gentle routine dental examination on a calm adult patient",
    doctorSlugs: ["dr-adrian-cole", "dr-ethan-morgan"],
    faqs: [
      {
        question: "How long does an initial dental examination take?",
        answer:
          "The consultation is scheduled for 30 minutes, allowing time for both the visual examination and an unhurried conversation.",
      },
      {
        question: "Does a routine examination include treatment?",
        answer:
          "An examination focuses on assessment and discussion. Any follow-up care is planned separately after your consultation.",
      },
    ],
    relatedSlugs: ["professional-cleaning", "preventive-dentistry", "restorative-dentistry"],
  },
  {
    slug: "professional-cleaning",
    name: "Professional Cleaning",
    shortName: "Cleaning",
    category: "Preventive",
    durationMinutes: 45,
    summary:
      "A professional cleaning appointment concept focused on gentle plaque removal and gum care.",
    description:
      "A thorough yet gentle hygiene appointment designed to remove surface plaque and tartar buildup while supporting long-term gum health and a fresh, clean feel.",
    consultationInvolves: [
      "Review of your daily brushing and interdental care routine.",
      "Gentle scaling and polishing using modern, low-discomfort hygiene instruments.",
      "Tailored guidance on maintaining gum health between visits.",
    ],
    image: "/images/services/cleaning.webp",
    imageAlt:
      "Dental hygienist performing a gentle professional teeth cleaning on a relaxed adult patient",
    doctorSlugs: ["dr-adrian-cole", "dr-maya-bennett"],
    faqs: [
      {
        question: "How long is a professional cleaning appointment?",
        answer: "A standard cleaning appointment is scheduled for 45 minutes.",
      },
      {
        question: "Can I book a cleaning on the same day as an examination?",
        answer:
          "In this booking preview, each service is scheduled individually so you can explore dedicated consultation durations.",
      },
    ],
    relatedSlugs: ["dental-examination", "preventive-dentistry", "teeth-whitening"],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    shortName: "Whitening",
    category: "Cosmetic",
    durationMinutes: 60,
    summary:
      "A cosmetic dentistry consultation exploring whitening options tailored to your smile.",
    description:
      "An individual cosmetic consultation to discuss shade goals, enamel suitability, and safe, dentist-guided whitening approaches.",
    consultationInvolves: [
      "Discussion of your aesthetic goals and natural tooth shade.",
      "Assessment of enamel health and existing restorations to determine suitability.",
      "Overview of available whitening pathways and aftercare considerations.",
    ],
    image: "/images/services/whitening.webp",
    imageAlt:
      "Cosmetic dentistry consultation with a dentist holding a shade guide",
    doctorSlugs: ["dr-maya-bennett", "dr-adrian-cole"],
    faqs: [
      {
        question: "Is everyone suitable for teeth whitening?",
        answer:
          "Suitability depends on overall oral health, enamel condition, and existing dental work, which are reviewed during your 60-minute consultation.",
      },
    ],
    relatedSlugs: ["professional-cleaning", "orthodontics", "dental-examination"],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Implants",
    category: "Restorative",
    durationMinutes: 45,
    summary:
      "An initial consultation regarding implant-based tooth replacement options.",
    description:
      "A dedicated restorative consultation using anatomical models and clear visual explanations to help you understand implant-based tooth replacement.",
    consultationInvolves: [
      "Discussion of missing tooth spaces and your functional or aesthetic priorities.",
      "Visual walkthrough using an anatomical demonstration model.",
      "Explanation of general assessment stages and expected timelines.",
    ],
    image: "/images/services/implants.webp",
    imageAlt:
      "Dentist showing an anatomical dental implant model during a consultation",
    doctorSlugs: ["dr-ethan-morgan", "dr-adrian-cole"],
    faqs: [
      {
        question: "What happens at an implant consultation?",
        answer:
          "The 45-minute appointment focuses on understanding your goals, explaining how implants work, and discussing what further clinical imaging may be needed.",
      },
    ],
    relatedSlugs: ["restorative-dentistry", "dental-examination", "orthodontics"],
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    shortName: "Orthodontics",
    category: "Orthodontics",
    durationMinutes: 45,
    summary:
      "An initial consultation regarding alignment and orthodontic options.",
    description:
      "A calm, informative alignment consultation exploring clear aligners and contemporary orthodontic pathways for adults and teens.",
    consultationInvolves: [
      "Discussion of tooth alignment, spacing, or bite concerns.",
      "Overview of clear aligner systems and traditional orthodontic considerations.",
      "Transparent explanation of consultation stages and typical care commitments.",
    ],
    image: "/images/services/orthodontics.webp",
    imageAlt:
      "Orthodontist holding a clear aligner tray during a patient consultation",
    doctorSlugs: ["dr-olivia-hayes", "dr-maya-bennett"],
    faqs: [
      {
        question: "Are clear aligners discussed during this consultation?",
        answer:
          "Yes. Dr. Olivia Hayes walks through clear aligner options alongside other alignment approaches based on your individual needs.",
      },
    ],
    relatedSlugs: ["teeth-whitening", "dental-examination", "childrens-dentistry"],
  },
  {
    slug: "restorative-dentistry",
    name: "Restorative Dentistry",
    shortName: "Restorative Care",
    category: "Restorative",
    durationMinutes: 45,
    summary:
      "A consultation regarding restorative treatment options for strength and comfort.",
    description:
      "A focused consultation addressing worn, chipped, or compromised teeth, exploring modern restorative materials designed for natural function.",
    consultationInvolves: [
      "Assessment of tooth structure, bite comfort, and existing restorations.",
      "Clear explanation of conservative restorative options.",
      "Collaborative planning around your comfort and priorities.",
    ],
    image: "/images/services/restorative.webp",
    imageAlt:
      "Dentist reviewing a digital dental scan with an adult patient",
    doctorSlugs: ["dr-ethan-morgan", "dr-adrian-cole"],
    faqs: [
      {
        question: "What does restorative dentistry cover?",
        answer:
          "It encompasses consultations for fillings, crowns, inlays, and other approaches aimed at restoring tooth function and comfort.",
      },
    ],
    relatedSlugs: ["dental-implants", "dental-examination", "preventive-dentistry"],
  },
  {
    slug: "preventive-dentistry",
    name: "Preventive Dentistry",
    shortName: "Preventive Care",
    category: "Preventive",
    durationMinutes: 30,
    summary:
      "An appointment concept focused on oral care and preventive guidance.",
    description:
      "A proactive 30-minute consultation centred on everyday habits, enamel protection, and early-stage preventive strategies.",
    consultationInvolves: [
      "Personalized review of brushing technique, flossing, and dietary habits.",
      "Discussion of fluoride, sensitivity management, and enamel care.",
      "Simple, sustainable recommendations for daily home care.",
    ],
    image: "/images/services/preventive.webp",
    imageAlt:
      "Dental practitioner discussing daily oral care with an adult patient",
    doctorSlugs: ["dr-adrian-cole", "dr-olivia-hayes"],
    faqs: [
      {
        question: "Who is preventive dentistry for?",
        answer:
          "Preventive consultations are suitable for anyone looking to maintain healthy teeth and gums and avoid avoidable dental issues.",
      },
    ],
    relatedSlugs: ["dental-examination", "professional-cleaning", "childrens-dentistry"],
  },
  {
    slug: "childrens-dentistry",
    name: "Children's Dentistry",
    shortName: "Children's Care",
    category: "Family",
    durationMinutes: 30,
    summary:
      "A family-oriented dental consultation concept in a calm, welcoming setting.",
    description:
      "A gentle, unhurried 30-minute consultation designed to help younger patients feel comfortable, curious, and at ease in the dental environment.",
    consultationInvolves: [
      "A friendly introduction to the treatment room at the child's own pace.",
      "Gentle visual check of developing teeth and gums.",
      "Supportive, practical guidance for parents on brushing and habits.",
    ],
    image: "/images/services/childrens.webp",
    imageAlt:
      "Gentle dentist smiling warmly with a young child and parent in a calm clinic room",
    doctorSlugs: ["dr-adrian-cole", "dr-olivia-hayes"],
    faqs: [
      {
        question: "How do you help children feel comfortable?",
        answer:
          "Appointments are paced calmly with clear, friendly explanations and zero rush, allowing children to build positive familiarity.",
      },
    ],
    relatedSlugs: ["preventive-dentistry", "dental-examination", "orthodontics"],
  },
];

export function getServiceBySlug(slug: string): DentalService | undefined {
  return DENTAL_SERVICES.find((s) => s.slug === slug);
}
