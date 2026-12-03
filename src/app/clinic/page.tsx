import React from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { CarePrinciplesStrip } from "@/components/sections/CarePrinciplesStrip";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "Our Clinic",
  description:
    "Explore the architectural spaces, treatment rooms, and patient-centred philosophy of AVENOR DENTAL.",
  alternates: { canonical: "/clinic" },
};

const SPACES = [
  {
    title: "Reception & Arrival",
    description:
      "A calm, unhurried welcome with white stone surfaces, soft teal accents, and natural daylight.",
    image: "/images/clinic/reception.webp",
    alt: "Minimalist white stone dental clinic reception with soft teal accents",
  },
  {
    title: "Waiting Lounge",
    description:
      "Comfortable seating and quiet acoustics designed to make waiting feel restorative rather than clinical.",
    image: "/images/clinic/lounge.webp",
    alt: "Bright modern dental clinic waiting lounge with boucle armchairs and natural daylight",
  },
  {
    title: "Treatment Suites",
    description:
      "Contemporary treatment rooms equipped with ergonomic dental chairs and soft, balanced lighting.",
    image: "/images/clinic/treatment-room.webp",
    alt: "Dentist examining an adult patient in a contemporary white and teal treatment room",
  },
  {
    title: "Consultation Room",
    description:
      "Private spaces dedicated to clear, unhurried conversations about your oral health and options.",
    image: "/images/clinic/consultation-room.webp",
    alt: "Private modern dental consultation room with digital display",
  },
  {
    title: "Sterilization & Prep",
    description:
      "Immaculate clinical preparation areas designed around modern hygiene and workflow clarity.",
    image: "/images/clinic/sterilization.webp",
    alt: "Pristine modern dental sterilization and clinical preparation area",
  },
];

export default function ClinicPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="editorial-label text-[#167C8C]">OUR CLINIC</p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Spaces designed for calm and clarity.
            </h1>
            <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
              Every detail of the AVENOR DENTAL environment—from natural
              daylight to acoustic warmth—is intended to support a reassuring
              patient experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {SPACES.map((space, idx) => (
              <div
                key={space.title}
                className={`space-y-4 ${idx === 0 ? "md:col-span-2" : ""}`}
              >
                <PhotographicFrame
                  src={space.image}
                  alt={space.alt}
                  priority={idx === 0}
                  className={`w-full rounded-[24px] ${
                    idx === 0 ? "aspect-[16/9]" : "aspect-[16/10]"
                  }`}
                />
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold text-[#17252B]">
                    {space.title}
                  </h2>
                  <p className="max-w-xl text-sm leading-relaxed text-[#52636B]">
                    {space.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CarePrinciplesStrip />
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
