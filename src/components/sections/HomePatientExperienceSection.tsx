import React from "react";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

const EXPERIENCE_PILLARS = [
  {
    title: "A welcoming environment",
    description:
      "Calm architectural spaces, natural daylight, and unhurried reception areas designed to put you at ease.",
  },
  {
    title: "Clear information",
    description:
      "Every consultation is explained in plain language, so you always know what to expect.",
  },
  {
    title: "A considered approach to care",
    description:
      "Thoughtful scheduling and attentive practitioners focused on your comfort from arrival to follow-up.",
  },
];

export function HomePatientExperienceSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="avenor-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="editorial-label text-[#167C8C]">
                PATIENT EXPERIENCE
              </p>
              <h2 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
                Designed around
                <br />
                your comfort.
              </h2>
            </div>

            <div className="space-y-6 pt-2">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-l-2 border-[#167C8C] pl-5 space-y-1.5"
                >
                  <h3 className="text-lg font-semibold text-[#17252B]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52636B]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PhotographicFrame
              src="/images/clinic/reception.webp"
              alt="Minimalist white stone dental clinic reception with soft teal accents"
              className="aspect-[4/3] w-full rounded-[20px] sm:col-span-2"
            />
            <PhotographicFrame
              src="/images/clinic/lounge.webp"
              alt="Bright modern dental clinic waiting lounge with boucle armchairs and natural daylight"
              className="aspect-[4/3] w-full rounded-[20px]"
            />
            <PhotographicFrame
              src="/images/clinic/consultation-room.webp"
              alt="Private modern dental consultation room with digital display"
              className="aspect-[4/3] w-full rounded-[20px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
