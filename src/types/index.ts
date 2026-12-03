export type ServiceCategory =
  | "General"
  | "Preventive"
  | "Cosmetic"
  | "Restorative"
  | "Orthodontics"
  | "Family";

export interface DentalService {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  durationMinutes: number;
  summary: string;
  description: string;
  consultationInvolves: string[];
  image: string;
  imageAlt: string;
  doctorSlugs: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export interface DoctorProfile {
  slug: string;
  name: string;
  focus: string;
  shortBio: string;
  approach: string;
  image: string;
  imageAlt: string;
  serviceSlugs: string[];
  availableDays: number[]; // 0 = Sun, 1 = Mon ... 6 = Sat
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface BookingState {
  serviceSlug: string | null;
  doctorSlug: string | null; // "any" or specific doctor slug
  selectedDate: string | null; // YYYY-MM-DD
  selectedTime: string | null; // HH:mm
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  referenceCode: string | null;
}
