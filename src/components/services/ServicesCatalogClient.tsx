"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { DENTAL_SERVICES } from "@/data/services";
import { ServiceCategory } from "@/types";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "General",
  "Preventive",
  "Cosmetic",
  "Restorative",
  "Orthodontics",
  "Family",
];

export function ServicesCatalogClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ServiceCategory>("All");

  const filtered = useMemo(() => {
    return DENTAL_SERVICES.filter((service) => {
      const matchesCategory =
        category === "All" || service.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.summary.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-10">
      {/* Search & Category Filters */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-[#103D48] text-white"
                  : "bg-[#F6F8F9] text-[#52636B] hover:bg-[#E5F2F5] hover:text-[#103D48]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52636B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dental services..."
            aria-label="Search dental services"
            className="w-full rounded-full border border-[#E2ECEF] bg-[#F6F8F9] py-2.5 pl-10 pr-4 text-sm text-[#17252B] placeholder:text-[#52636B] focus:border-[#167C8C] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#F6F8F9] p-12 text-center">
          <p className="text-base font-medium text-[#17252B]">
            No services matched your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 rounded-full bg-[#103D48] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <div
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-[20px] bg-[#F6F8F9]"
            >
              <Link
                href={`/services/${service.slug}`}
                className="relative block aspect-[4/3] overflow-hidden"
              >
                <PhotographicFrame
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#167C8C]">
                    <span>{service.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#52636B]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.durationMinutes} min
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-[#17252B]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[#103D48]"
                    >
                      {service.name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#52636B]">
                    {service.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E2ECEF]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm font-semibold text-[#103D48] hover:text-[#167C8C]"
                  >
                    Learn More
                  </Link>
                  <Link
                    href={`/appointments?service=${service.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#103D48] px-4 py-2 text-xs font-semibold text-white hover:bg-[#167C8C] transition-colors"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
