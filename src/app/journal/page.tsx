import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Editorial articles on daily oral care, routine examinations, professional cleaning, and orthodontic consultations.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="editorial-label text-[#167C8C]">JOURNAL</p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              A little more to smile about.
            </h1>
            <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
              Thoughtful, accessible guides on oral care habits and what to
              expect during dental consultations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {JOURNAL_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-[#F6F8F9] transition-shadow hover:shadow-md"
              >
                <PhotographicFrame
                  src={article.image}
                  alt={article.imageAlt}
                  className="aspect-[3/2] w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col justify-between p-7 space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#167C8C]">
                      <span>{article.category}</span>
                      <span className="text-[#52636B]">
                        {article.readingTime}
                      </span>
                    </div>
                    <h2 className="text-2xl font-semibold leading-snug text-[#17252B] group-hover:text-[#103D48]">
                      {article.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#52636B]">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103D48]">
                    <span>Read Article</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
