import { JournalArticle } from "@/types";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "building-a-simple-daily-oral-care-routine",
    title: "Building a Simple Daily Oral Care Routine",
    category: "Preventive Care",
    readingTime: "4 min read",
    publishedAt: "2026-10-12",
    excerpt:
      "A consistent, unhurried daily routine is the foundation of long-term oral health. Here is how to keep it practical and effective.",
    image: "/images/journal/daily-oral-care.webp",
    imageAlt:
      "Minimalist bathroom vanity with matte white electric toothbrush and ceramic cup",
    sections: [
      {
        heading: "Consistency matters more than complexity",
        paragraphs: [
          "An effective daily oral care routine does not require an elaborate shelf of products. Brushing twice a day for two minutes with a soft-bristled toothbrush and fluoride toothpaste remains the cornerstone of preventive care.",
          "Gentle, circular or angled motions along the gumline help remove plaque without irritating delicate gum tissue or wearing down enamel.",
        ],
      },
      {
        heading: "Interdental cleaning once a day",
        paragraphs: [
          "Toothbrush bristles cannot reach the tight spaces between teeth. Using dental floss or appropriately sized interdental brushes once daily helps keep those areas clean and supports gum comfort.",
          "If you are unsure which interdental tool suits your spacing, a dental hygienist or dentist can demonstrate options during a routine visit.",
        ],
      },
      {
        heading: "Mindful everyday habits",
        paragraphs: [
          "Drinking water after meals, limiting frequent sugary snacks, and replacing your toothbrush head every three months are small habits that quietly protect your smile over time.",
        ],
      },
    ],
  },
  {
    slug: "what-to-expect-during-a-routine-dental-examination",
    title: "What to Expect During a Routine Dental Examination",
    category: "Patient Guide",
    readingTime: "5 min read",
    publishedAt: "2026-10-28",
    excerpt:
      "Knowing what happens during an examination can make your visit feel calmer, clearer, and more predictable.",
    image: "/images/journal/routine-examination.webp",
    imageAlt:
      "Calm adult patient speaking with a dentist in a bright modern clinic",
    sections: [
      {
        heading: "Starting with a conversation",
        paragraphs: [
          "A thoughtful dental examination begins before you recline in the chair. Your dentist will ask about any sensitivity, changes you have noticed, or questions you would like to cover.",
          "Sharing what makes you most comfortable—whether that is taking breaks or having each step explained—helps tailor the pace of your visit.",
        ],
      },
      {
        heading: "A calm, methodical check",
        paragraphs: [
          "Using a small mirror and gentle lighting, the dentist checks your teeth, gums, bite, and existing restorations. The goal is to spot early signs of wear or plaque buildup and confirm what is already healthy.",
        ],
      },
      {
        heading: "Clear next steps",
        paragraphs: [
          "At the end of the appointment, findings are explained in plain language. If any follow-up care is recommended, you can discuss options and timing without pressure.",
        ],
      },
    ],
  },
  {
    slug: "understanding-professional-dental-cleaning",
    title: "Understanding Professional Dental Cleaning",
    category: "Hygiene",
    readingTime: "4 min read",
    publishedAt: "2026-11-09",
    excerpt:
      "How professional hygiene appointments complement your daily brushing and support long-term gum health.",
    image: "/images/journal/professional-cleaning.webp",
    imageAlt:
      "Sterile modern dental hygiene instruments neatly arranged on a crisp white tray",
    sections: [
      {
        heading: "Why daily brushing is not quite enough",
        paragraphs: [
          "Even with thorough brushing and flossing, plaque can mineralize into tartar in hard-to-reach areas along the gumline. Once hardened, tartar cannot be removed with a standard toothbrush.",
        ],
      },
      {
        heading: "Gentle scaling and polishing",
        paragraphs: [
          "During a professional cleaning, a dental practitioner uses specialized instruments to gently lift away tartar and surface stains, followed by polishing to leave tooth surfaces smooth.",
        ],
      },
      {
        heading: "Supporting gum comfort",
        paragraphs: [
          "Regular hygiene visits help keep gums calm and healthy, while giving you an opportunity to refine your home care technique.",
        ],
      },
    ],
  },
  {
    slug: "a-guide-to-discussing-orthodontic-options-with-your-dentist",
    title: "A Guide to Discussing Orthodontic Options With Your Dentist",
    category: "Orthodontics",
    readingTime: "5 min read",
    publishedAt: "2026-11-21",
    excerpt:
      "Questions to bring to an alignment consultation so you can compare clear aligners and other pathways with confidence.",
    image: "/images/journal/orthodontic-options.webp",
    imageAlt:
      "Transparent clear dental aligner resting on a matte white and soft-teal surface",
    sections: [
      {
        heading: "Clarifying your goals",
        paragraphs: [
          "Whether you are noticing minor crowding, spacing, or bite discomfort, sharing your primary motivation helps your orthodontist focus the consultation on what matters most to you.",
        ],
      },
      {
        heading: "Understanding suitability",
        paragraphs: [
          "Clear aligners are a popular, discreet option for many adults, but suitability depends on individual tooth movement needs and gum health. A clinical assessment determines which approach is most appropriate.",
        ],
      },
      {
        heading: "Planning for retention",
        paragraphs: [
          "Long-term alignment relies on retainers after active movement is complete. Asking about retention early ensures you have a realistic picture of the full journey.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
