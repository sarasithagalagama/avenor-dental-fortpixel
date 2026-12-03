import React from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { ContactFormClient } from "@/components/forms/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Demonstration contact page for the AVENOR DENTAL portfolio concept by FortPixel.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="editorial-label text-[#167C8C]">CONTACT</p>
              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
                Get in touch.
              </h1>
              <p className="text-base leading-relaxed text-[#52636B]">
                AVENOR DENTAL is a fictional portfolio concept by FortPixel and
                does not operate a physical dental clinic. Use the form to
                preview the enquiry experience.
              </p>
              <PhotographicFrame
                src="/images/clinic/lounge.webp"
                alt="Bright modern dental clinic waiting lounge"
                className="aspect-[4/3] w-full rounded-[20px]"
              />
            </div>

            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>
    </InnerPageShell>
  );
}
