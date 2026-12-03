import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES, getArticleBySlug } from "@/data/journal";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <InnerPageShell>
      <article className="py-12 md:py-20">
        <div className="avenor-container max-w-4xl space-y-10">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#103D48] hover:text-[#167C8C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>

          <header className="space-y-4">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#167C8C]">
              <span>{article.category}</span>
              <span className="text-[#52636B]">•</span>
              <span className="text-[#52636B]">{article.readingTime}</span>
            </div>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#17252B]">
              {article.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#52636B]">
              {article.excerpt}
            </p>
          </header>

          <PhotographicFrame
            src={article.image}
            alt={article.imageAlt}
            priority
            className="aspect-[3/2] w-full rounded-[24px]"
          />

          <div className="space-y-8 pt-2">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-semibold text-[#17252B]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-[#52636B]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related Articles */}
          <div className="border-t border-[#E2ECEF] pt-10 space-y-6">
            <h2 className="text-xl font-semibold text-[#17252B]">
              More from the Journal
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/journal/${rel.slug}`}
                  className="group rounded-2xl bg-[#F6F8F9] p-5 transition-colors hover:bg-[#E5F2F5]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#167C8C]">
                    {rel.category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[#17252B]">
                    {rel.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#103D48]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      <FinalAppointmentCta />
    </InnerPageShell>
  );
}
