import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DENTAL_SERVICES } from "@/data/services";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

export function HomeServicesSection() {
  const featured = DENTAL_SERVICES.slice(0, 6);

  return (
    <section className="py-20 md:py-28">
      <div className="avenor-container">
        {/* Asymmetric Editorial Introduction */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="editorial-label text-[#167C8C]">OUR SERVICES</p>
            <h2 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
              Discover a better
              <br />
              dental experience.
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
              Explore a considered range of dental services, from routine
              examinations to specialist smile care.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#103D48] hover:text-[#167C8C] transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Photography-led Service Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[20px] bg-[#103D48]"
            >
              <PhotographicFrame
                src={service.image}
                alt={service.imageAlt}
                className="h-full w-full"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              {/* Localized Bottom Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2A32]/90 via-[#0B2A32]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5F2F5]/90">
                    {service.durationMinutes} min consultation
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    {service.name}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#103D48] transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
