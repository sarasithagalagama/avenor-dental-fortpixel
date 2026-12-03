import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InnerPageShell } from "@/components/layout/InnerPageShell";

export default function NotFound() {
  return (
    <InnerPageShell>
      <section className="py-24 md:py-32">
        <div className="avenor-container max-w-xl text-center space-y-6">
          <p className="editorial-label text-[#167C8C]">404 — PAGE NOT FOUND</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#17252B] md:text-5xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="text-base leading-relaxed text-[#52636B]">
            The page you are looking for may have moved or is no longer
            available.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
            >
              <span>Return Home</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/appointments"
              className="inline-flex items-center gap-2 rounded-full border border-[#E2ECEF] px-6 py-3.5 text-sm font-semibold text-[#17252B] hover:bg-[#F6F8F9] transition-colors"
            >
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </InnerPageShell>
  );
}
