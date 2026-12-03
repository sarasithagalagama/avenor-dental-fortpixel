import React from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { GENERAL_FAQS } from "@/data/site";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about the AVENOR DENTAL website concept and appointment booking preview.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container max-w-4xl space-y-10">
          <div className="space-y-4">
            <p className="editorial-label text-[#167C8C]">FAQ</p>
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Frequently asked questions.
            </h1>
          </div>

          <div className="space-y-4">
            {GENERAL_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[20px] bg-[#F6F8F9] p-6 md:p-8"
              >
                <h2 className="text-lg font-semibold text-[#17252B]">
                  {faq.question}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52636B] md:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
