import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the illustrative dental practitioner profiles at AVENOR DENTAL.",
  alternates: { canonical: "/doctors" },
};

export default function DoctorsPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="editorial-label text-[#167C8C]">OUR DOCTORS</p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Meet the people behind your care.
            </h1>
            <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
              Each practitioner brings a calm, attentive approach to their
              clinical focus. Note: These profiles are illustrative fictional
              identities created for this website concept.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doc) => (
              <div
                key={doc.slug}
                className="flex flex-col overflow-hidden rounded-[24px] bg-[#F6F8F9] sm:flex-row"
              >
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="sm:w-2/5 shrink-0"
                >
                  <PhotographicFrame
                    src={doc.image}
                    alt={doc.imageAlt}
                    className="aspect-[4/5] h-full w-full"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6 md:p-8 space-y-5">
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#167C8C]">
                      {doc.focus}
                    </p>
                    <h2 className="text-2xl font-semibold text-[#17252B]">
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="hover:text-[#103D48]"
                      >
                        {doc.name}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#52636B]">
                      {doc.shortBio}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="text-sm font-semibold text-[#103D48] hover:text-[#167C8C]"
                    >
                      View Profile
                    </Link>
                    <Link
                      href={`/appointments?doctor=${doc.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#103D48] px-4 py-2 text-xs font-semibold text-white hover:bg-[#167C8C] transition-colors"
                    >
                      <span>Book with {doc.name.split(" ")[1]}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
