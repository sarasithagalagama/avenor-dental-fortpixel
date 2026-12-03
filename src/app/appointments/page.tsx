import React, { Suspense } from "react";
import type { Metadata } from "next";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { BookingSystemClient } from "@/components/booking/BookingSystemClient";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Interactive appointment booking preview for AVENOR DENTAL. Select a service, practitioner, date, and illustrative time slot.",
  alternates: { canonical: "/appointments" },
};

export default function AppointmentsPage() {
  return (
    <InnerPageShell>
      <section className="py-12 md:py-16">
        <div className="avenor-container space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="editorial-label text-[#167C8C]">APPOINTMENTS</p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Schedule your consultation.
            </h1>
          </div>

          <Suspense
            fallback={
              <div className="rounded-[24px] bg-[#F6F8F9] p-12 text-sm text-[#52636B]">
                Loading appointment booking interface...
              </div>
            }
          >
            <BookingSystemClient />
          </Suspense>
        </div>
      </section>
    </InnerPageShell>
  );
}
