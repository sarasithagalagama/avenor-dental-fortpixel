import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { GENERAL_FAQS } from "@/data/site";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "Patient Care",
  description:
    "Helpful guidance on preparing for an initial dental consultation, general oral hygiene, and appointment options.",
  alternates: { canonical: "/patient-care" },
};

const PATIENT_GUIDES = [
  {
    title: "Preparing for your initial appointment",
    body: "Arriving a few minutes early allows you to settle into the lounge. Feel free to bring a list of any questions, sensitivities, or goals you would like to discuss.",
  },
  {
    title: "What a consultation generally involves",
    body: "Initial visits focus on conversation and a calm visual assessment. Your practitioner explains observations in plain language before any follow-up options are considered.",
  },
  {
    title: "General oral hygiene information",
    body: "Brushing twice daily with fluoride toothpaste, cleaning between teeth once a day, and attending routine check-ups form the basis of preventive oral care.",
  },
  {
    title: "Understanding appointment options",
    body: "Consultation durations range from 30 to 60 minutes depending on the service category, ensuring adequate time for unhurried discussion.",
  },
];

export default function PatientCarePage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="editorial-label text-[#167C8C]">PATIENT CARE</p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Clear guidance for every visit.
            </h1>
            <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
              General educational information to help you prepare for a dental
              consultation. This content does not replace personalized advice
              from a qualified dental professional.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PATIENT_GUIDES.map((guide) => (
              <div
                key={guide.title}
                className="rounded-[20px] bg-[#F6F8F9] p-7 space-y-3"
              >
                <h2 className="text-xl font-semibold text-[#17252B]">
                  {guide.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#52636B]">
                  {guide.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-[24px] bg-[#E5F2F5] p-8 md:p-10 space-y-6">
            <h2 className="text-2xl font-semibold text-[#103D48]">
              Common questions
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {GENERAL_FAQS.map((faq) => (
                <div key={faq.question} className="rounded-2xl bg-white p-5">
                  <h3 className="text-sm font-semibold text-[#17252B]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52636B]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
              >
                <span>Preview an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
