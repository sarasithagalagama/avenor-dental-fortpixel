import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

export function HomeJournalSection() {
  const articles = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-[#F6F8F9]">
      <div className="avenor-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="editorial-label text-[#167C8C]">JOURNAL</p>
            <h2 className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              A little more to smile about.
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#103D48] hover:text-[#167C8C] transition-colors"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[20px] bg-white transition-shadow hover:shadow-md"
            >
              <PhotographicFrame
                src={article.image}
                alt={article.imageAlt}
                className="aspect-[3/2] w-full"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#167C8C]">
                    <span>{article.category}</span>
                    <span className="text-[#52636B]">{article.readingTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-[#17252B] group-hover:text-[#103D48]">
                    {article.title}
                  </h3>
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
  );
}
