import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { DOCTORS, getDoctorBySlug } from "@/data/doctors";
import { DENTAL_SERVICES } from "@/data/services";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoctorBySlug(slug);
  if (!doc) return { title: "Doctor Not Found" };
  return {
    title: `${doc.name} — ${doc.focus}`,
    description: doc.shortBio,
    alternates: { canonical: `/doctors/${doc.slug}` },
  };
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDoctorBySlug(slug);
  if (!doc) notFound();

  const services = DENTAL_SERVICES.filter((s) =>
    doc.serviceSlugs.includes(s.slug)
  );

  return (
    <InnerPageShell>
      <section className="py-12 md:py-20">
        <div className="avenor-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <PhotographicFrame
                src={doc.image}
                alt={doc.imageAlt}
                priority
                className="aspect-[4/5] w-full rounded-[24px]"
              />
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="editorial-label text-[#167C8C]">{doc.focus}</p>
                <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
                  {doc.name}
                </h1>
                <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
                  {doc.shortBio}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F6F8F9] p-6 space-y-2">
                <h2 className="text-base font-semibold text-[#17252B]">
                  Consultation Approach
                </h2>
                <p className="text-sm leading-relaxed text-[#52636B]">
                  {doc.approach}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-base font-semibold text-[#17252B]">
                  Associated Services
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="rounded-full bg-[#E5F2F5] px-4 py-2 text-xs font-semibold text-[#103D48] hover:bg-[#167C8C] hover:text-white transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/appointments?doctor=${doc.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-7 py-4 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
                >
                  <span>Book with {doc.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/doctors"
                  className="text-sm font-semibold text-[#52636B] hover:text-[#103D48]"
                >
                  All Doctors
                </Link>
              </div>

              <p className="text-xs text-[#6C7D85]">
                Illustrative profile: {doc.name} is a fictional practitioner
                created for the AVENOR DENTAL portfolio concept.
              </p>
            </div>
          </div>
        </div>
      </section>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
