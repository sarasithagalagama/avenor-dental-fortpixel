"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { DENTAL_SERVICES, getServiceBySlug } from "@/data/services";
import { getDoctorsForService, getDoctorBySlug } from "@/data/doctors";
import { useBookingStore } from "@/store/bookingStore";

export function HomeBookingPreviewSection() {
  const router = useRouter();
  const {
    serviceSlug,
    doctorSlug,
    selectedDate,
    setService,
    setDoctor,
    setDate,
  } = useBookingStore();

  const activeService =
    getServiceBySlug(serviceSlug || "dental-examination") || DENTAL_SERVICES[0];
  const compatibleDoctors = getDoctorsForService(activeService.slug);
  const activeDoctor =
    doctorSlug && doctorSlug !== "any" ? getDoctorBySlug(doctorSlug) : null;

  const todayStr = new Date().toISOString().split("T")[0];

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/appointments");
  };

  return (
    <section className="py-16 md:py-24 bg-[#F6F8F9]">
      <div className="avenor-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Teal Appointment Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[#103D48] p-8 text-white shadow-lg md:p-10">
              <p className="editorial-label text-[#E5F2F5]/80">
                APPOINTMENT SUMMARY
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {activeService.name}
              </h3>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-6 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2.5 text-[#E5F2F5]/80">
                    <User className="h-4 w-4" aria-hidden="true" />
                    Preferred Doctor
                  </span>
                  <span className="font-semibold text-white">
                    {activeDoctor ? activeDoctor.name : "Any Available Doctor"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2.5 text-[#E5F2F5]/80">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Consultation Duration
                  </span>
                  <span className="font-semibold text-white">
                    {activeService.durationMinutes} minutes
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2.5 text-[#E5F2F5]/80">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Preferred Date
                  </span>
                  <span className="font-semibold text-white">
                    {selectedDate || "Select on next step"}
                  </span>
                </div>
              </div>

              <p className="mt-8 rounded-xl bg-white/10 p-4 text-xs leading-relaxed text-[#E5F2F5]/90">
                Illustrative appointment preview. Select your preferred options
                to explore available demonstration times.
              </p>
            </div>
          </div>

          {/* Right: Interactive Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="editorial-label text-[#167C8C]">ONLINE BOOKING</p>
              <h2 className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#17252B]">
                Your next smile
                <br />
                starts here.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-[#52636B]">
                Choose a service, select your preferred doctor and find a
                convenient appointment time.
              </p>
            </div>

            <form
              onSubmit={handleContinue}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="sm:col-span-2">
                <label
                  htmlFor="preview-service"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
                >
                  Select Service
                </label>
                <select
                  id="preview-service"
                  value={activeService.slug}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3.5 text-sm font-medium text-[#17252B] focus:border-[#167C8C] focus:outline-none"
                >
                  {DENTAL_SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name} ({s.durationMinutes} min)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="preview-doctor"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
                >
                  Select Doctor
                </label>
                <select
                  id="preview-doctor"
                  value={doctorSlug || "any"}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3.5 text-sm font-medium text-[#17252B] focus:border-[#167C8C] focus:outline-none"
                >
                  <option value="any">Any Available Doctor</option>
                  {compatibleDoctors.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name} — {d.focus}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="preview-date"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
                >
                  Select Date
                </label>
                <input
                  id="preview-date"
                  type="date"
                  min={todayStr}
                  value={selectedDate || ""}
                  onChange={(e) => setDate(e.target.value || null)}
                  className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3.5 text-sm font-medium text-[#17252B] focus:border-[#167C8C] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#167C8C]"
                >
                  <span>Continue to Booking</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
