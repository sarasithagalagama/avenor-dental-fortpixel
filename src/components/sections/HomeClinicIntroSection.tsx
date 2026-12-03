import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

export function HomeClinicIntroSection() {
  const featuredDoctors = DOCTORS.slice(0, 2);

  return (
    <section className="py-12 md:py-20">
      <div className="avenor-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Large Clinic Photograph */}
          <div className="lg:col-span-6">
            <PhotographicFrame
              src="/images/clinic/treatment-room.jpg"
              alt="Dentist examining an adult patient in a contemporary white and teal treatment room"
              className="aspect-[4/3] w-full rounded-[24px]"
            />
          </div>

          {/* Right: Editorial Copy + 2 Compact Doctor Cards */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <p className="editorial-label text-[#167C8C]">
                THE AVENOR APPROACH
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#17252B]">
                Modern dentistry.
                <br />A more personal approach.
              </h2>
              <p className="text-base leading-relaxed text-[#52636B] md:text-lg">
                Thoughtfully designed spaces and a patient-centred approach
                bring comfort and clarity to every stage of the dental
                experience.
              </p>
            </div>

            <ul className="space-y-3">
              {[
                "Patient-centred care",
                "Modern clinical environments",
                "Clear treatment communication",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-[#17252B] md:text-base"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E5F2F5] text-[#103D48]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <Link
                href="/clinic"
                className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#167C8C]"
              >
                <span>Discover Our Clinic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Two Compact Doctor Profile Cards */}
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {featuredDoctors.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/doctors/${doc.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-[#F6F8F9] p-4 transition-colors hover:bg-[#E5F2F5]"
                >
                  <PhotographicFrame
                    src={doc.image}
                    alt={doc.imageAlt}
                    className="h-16 w-16 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-[#17252B] group-hover:text-[#103D48]">
                      {doc.name}
                    </p>
                    <p className="text-xs font-medium text-[#52636B]">
                      {doc.focus}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
