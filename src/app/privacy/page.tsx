import React from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy notice for the AVENOR DENTAL portfolio concept website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <InnerPageShell>
      <section className="py-14 md:py-20">
        <div className="avenor-container max-w-3xl space-y-6">
          <p className="editorial-label text-[#167C8C]">LEGAL</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#17252B]">
            Privacy Policy
          </h1>
          <p className="text-base leading-relaxed text-[#52636B]">
            AVENOR DENTAL is a fictional healthcare website concept designed and
            developed by FortPixel. It does not provide clinical services, and
            no real patient appointments are scheduled.
          </p>
          <p className="text-sm leading-relaxed text-[#52636B]">
            Any information entered into the appointment booking preview or
            contact demonstration form remains strictly in temporary browser
            memory for the duration of your session. It is not transmitted to
            external servers, not stored in localStorage, and not used for
            marketing or clinical purposes.
          </p>
        </div>
      </section>
    </InnerPageShell>
  );
}
