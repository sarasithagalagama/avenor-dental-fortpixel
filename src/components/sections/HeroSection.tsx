"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";
import { useBookingStore } from "@/store/bookingStore";

const HERO_SHORTCUTS = [
  { label: "Examination", slug: "dental-examination" },
  { label: "Cleaning", slug: "professional-cleaning" },
  { label: "Whitening", slug: "teeth-whitening" },
  { label: "Implants", slug: "dental-implants" },
  { label: "Orthodontics", slug: "orthodontics" },
  { label: "Restorative Care", slug: "restorative-dentistry" },
];

export function HeroSection() {
  const setService = useBookingStore((s) => s.setService);

  return (
    <section className="pt-3 md:pt-5">
      <div className="avenor-container">
        <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] bg-[#103D48] min-h-[680px] flex flex-col justify-between">
          {/* Desktop Hero Photograph */}
          <div className="absolute inset-0 hidden md:block">
            <PhotographicFrame
              src="/images/hero/hero-desktop.jpg"
              alt="Adult female patient reclining comfortably in a modern dental chair during a routine examination"
              priority
              className="h-full w-full"
              imgClassName="object-[70%_center]"
            />
          </div>

          {/* Mobile Hero Photograph */}
          <div className="absolute inset-0 block md:hidden">
            <PhotographicFrame
              src="/images/hero/hero-mobile.jpg"
              alt="Adult female patient reclining comfortably in a modern dental chair"
              priority
              className="h-full w-full"
              imgClassName="object-[65%_20%]"
            />
          </div>

          {/* Localized Dark Gradients for Guaranteed Text Contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2A32]/90 via-[#0B2A32]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2A32]/85 via-transparent to-transparent md:hidden"
          />

          {/* Integrated Header (Normal Flow Layer) */}
          <div className="relative z-30">
            <SiteHeader heroOverlay />
          </div>

          {/* Hero Content (Separate Flow Layer with 112px+ Top Clearance) */}
          <div className="relative z-20 flex flex-col justify-between gap-8 px-6 pb-10 pt-28 md:px-12 md:pb-12 md:pt-32 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full max-w-[640px] min-w-0"
            >
              <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D5EDF2] opacity-100">
                A NEW STANDARD IN DENTAL CARE
              </p>

              <h1 className="m-0 text-[clamp(36px,4.1vw,62px)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
                <span className="block">Modern dentistry.</span>
                <span className="block">Personal care.</span>
                <span className="block">Confident smiles.</span>
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#E5F2F5]/95 md:mt-6 md:text-lg">
                A more considered approach to dental care, designed around your
                comfort and everyday confidence.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#103D48] shadow-sm transition-colors hover:bg-[#E5F2F5]"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>

              {/* Balanced 2x3 Service Shortcuts */}
              <div className="mt-6 grid max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-3">
                {HERO_SHORTCUTS.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/appointments?service=${item.slug}`}
                    onClick={() => setService(item.slug)}
                    className="rounded-full border border-white/20 bg-[#103D48]/70 px-3.5 py-2 text-center text-xs font-medium text-[#E5F2F5] transition-colors hover:border-white/50 hover:bg-[#167C8C] hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Floating Doctor Information Card (Lower-Right) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
              className="w-full max-w-[300px] self-start rounded-2xl bg-[#FAFBFB] p-4 shadow-xl lg:self-end"
            >
              <div className="flex items-center gap-3.5">
                <PhotographicFrame
                  src="/images/doctors/dr-adrian-cole.jpg"
                  alt="Dr. Adrian Cole"
                  priority
                  className="h-16 w-16 shrink-0 rounded-xl"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#17252B]">
                    Dr. Adrian Cole
                  </p>
                  <p className="text-xs font-medium text-[#52636B]">
                    General Dentistry
                  </p>
                  <Link
                    href="/doctors/dr-adrian-cole"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#103D48] hover:text-[#167C8C]"
                  >
                    <span>View Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
