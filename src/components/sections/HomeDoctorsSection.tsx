import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

export function HomeDoctorsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="avenor-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="editorial-label text-[#167C8C]">OUR TEAM</p>
            <h2 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Meet the people
              <br />
              behind your care.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52636B]">
            Illustrative practitioner profiles representing our calm,
            collaborative approach to modern dentistry.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc) => (
            <div key={doc.slug} className="group flex flex-col">
              <Link
                href={`/doctors/${doc.slug}`}
                className="relative block aspect-[4/5] overflow-hidden rounded-[20px] bg-[#103D48]"
              >
                <PhotographicFrame
                  src={doc.image}
                  alt={doc.imageAlt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2A32]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <h3 className="text-lg font-semibold text-white">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#E5F2F5]">
                    {doc.focus}
                  </p>
                </div>
              </Link>

              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="text-sm font-semibold text-[#103D48] hover:text-[#167C8C] transition-colors"
                >
                  View Profile
                </Link>
                <Link
                  href={`/appointments?doctor=${doc.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#52636B] hover:text-[#103D48] transition-colors"
                >
                  <span>Book</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
