import React from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { ServicesCatalogClient } from "@/components/services/ServicesCatalogClient";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "Dental Services",
  description:
    "Explore our dental consultation services, from routine examinations and professional cleaning to cosmetic, implant, and orthodontic consultations.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="editorial-label text-[#167C8C]">OUR SERVICES</p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Considered dental care, tailored to you.
            </h1>
            <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
              Browse our eight dental consultation categories. Durations reflect
              scheduled consultation time; any treatment plan is discussed
              following an individual assessment.
            </p>
          </div>

          <ServicesCatalogClient />
        </div>
      </section>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
