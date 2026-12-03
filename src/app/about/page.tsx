import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { CarePrinciplesStrip } from "@/components/sections/CarePrinciplesStrip";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the AVENOR DENTAL brand concept, patient-centred philosophy, and FortPixel design direction.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="editorial-label text-[#167C8C]">ABOUT AVENOR</p>
              <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
                Modern dentistry, centred around you.
              </h1>
              <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
                AVENOR DENTAL is a self-initiated healthcare website concept
                created by FortPixel to demonstrate how contemporary dental
                practices can present clinical care with warmth, transparency,
                and refined digital craft.
              </p>
              <p className="text-sm leading-relaxed text-[#52636B]">
                Rather than relying on generic medical templates or exaggerated
                claims, the experience prioritizes calm editorial photography,
                clear consultation durations, and an intuitive appointment
                preview system.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/clinic"
                  className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
                >
                  <span>Explore Our Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/doctors"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2ECEF] px-6 py-3.5 text-sm font-semibold text-[#17252B] hover:bg-[#F6F8F9] transition-colors"
                >
                  <span>Meet Our Doctors</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotographicFrame
                src="/images/clinic/reception.webp"
                alt="Minimalist white stone dental clinic reception with soft teal accents"
                priority
                className="aspect-[4/3] w-full rounded-[24px]"
              />
            </div>
          </div>
        </div>
      </section>
      <CarePrinciplesStrip />
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
