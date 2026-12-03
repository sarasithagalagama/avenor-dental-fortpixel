import React from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for the AVENOR DENTAL portfolio concept website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container max-w-3xl space-y-6">
          <p className="editorial-label text-[#167C8C]">LEGAL</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#17252B]">
            Terms of Use
          </h1>
          <p className="text-base leading-relaxed text-[#52636B]">
            AVENOR DENTAL is a self-initiated portfolio concept by FortPixel.
            All clinic spaces, practitioner profiles, consultation durations,
            and appointment availability displayed on this website are
            illustrative.
          </p>
          <p className="text-sm leading-relaxed text-[#52636B]">
            Nothing on this website constitutes medical or dental advice,
            diagnosis, or treatment. Always consult a qualified dental
            professional for personal oral health guidance.
          </p>
        </div>
      </section>
    </InnerPageShell>
  );
}
