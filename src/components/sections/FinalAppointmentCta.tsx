import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

export function FinalAppointmentCta() {
  return (
    <section className="py-16 md:py-24">
      <div className="avenor-container">
        <div className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-[#E5F2F5] lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-center p-8 md:p-14 space-y-6">
            <h2 className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#103D48]">
              Make time
              <br />
              for your smile.
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-[#52636B]">
              Discover a dental care experience built around you.
            </p>
            <div>
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#167C8C]"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[280px] lg:min-h-[420px]">
            <PhotographicFrame
              src="/images/campaigns/cta-clinic-room.webp"
              alt="Contemporary white dental treatment room with a soft-teal dental chair and natural daylight"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
