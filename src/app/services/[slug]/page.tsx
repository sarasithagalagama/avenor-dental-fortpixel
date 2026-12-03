import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock } from "lucide-react";
import { DENTAL_SERVICES, getServiceBySlug } from "@/data/services";
import { getDoctorsForService } from "@/data/doctors";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export function generateStaticParams() {
  return DENTAL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const doctors = getDoctorsForService(service.slug);
  const related = DENTAL_SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  return (
    <InnerPageShell>
      {/* Photographic Hero */}
      <section className="py-10 md:py-16">
        <div className="avenor-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="editorial-label text-[#167C8C]">
                  {service.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F2F5] px-3 py-1 text-xs font-semibold text-[#103D48]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {service.durationMinutes} min consultation
                </span>
              </div>

              <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
                {service.name}
              </h1>

              <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/appointments?service=${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2ECEF] px-6 py-3.5 text-sm font-semibold text-[#17252B] hover:bg-[#F6F8F9] transition-colors"
                >
                  <span>All Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotographicFrame
                src={service.image}
                alt={service.imageAlt}
                priority
                className="aspect-[4/3] w-full rounded-[24px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What a Consultation May Involve */}
      <section className="py-14 bg-[#F6F8F9]">
        <div className="avenor-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="editorial-label text-[#167C8C]">CONSULTATION</p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#17252B]">
                What your initial visit may involve.
              </h2>
              <p className="text-sm leading-relaxed text-[#52636B]">
                Every appointment is paced around your comfort. Individual
                recommendations depend on a clinical assessment.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {service.consultationInvolves.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl bg-white p-5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F2F5] text-[#103D48]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-[#17252B] md:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Doctors */}
      <section className="py-16">
        <div className="avenor-container space-y-8">
          <div className="space-y-2">
            <p className="editorial-label text-[#167C8C]">PRACTITIONERS</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#17252B]">
              Doctors for {service.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doc) => (
              <Link
                key={doc.slug}
                href={`/doctors/${doc.slug}`}
                className="group flex items-center gap-4 rounded-2xl bg-[#F6F8F9] p-4 transition-colors hover:bg-[#E5F2F5]"
              >
                <PhotographicFrame
                  src={doc.image}
                  alt={doc.imageAlt}
                  className="h-20 w-20 shrink-0 rounded-xl"
                />
                <div>
                  <h3 className="text-base font-semibold text-[#17252B] group-hover:text-[#103D48]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#52636B]">
                    {doc.focus}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#103D48]">
                    View Profile <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-14 bg-[#F6F8F9]">
          <div className="avenor-container max-w-4xl space-y-8">
            <h2 className="text-2xl font-semibold text-[#17252B] md:text-3xl">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl bg-white p-6">
                  <h3 className="text-base font-semibold text-[#17252B]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52636B]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-16">
          <div className="avenor-container space-y-8">
            <h2 className="text-2xl font-semibold text-[#17252B]">
              Related services
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group rounded-2xl bg-[#F6F8F9] p-6 transition-colors hover:bg-[#E5F2F5]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#167C8C]">
                    {rel.durationMinutes} min
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#17252B]">
                    {rel.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#52636B]">{rel.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
