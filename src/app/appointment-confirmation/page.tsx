"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { InnerPageShell } from "@/components/layout/InnerPageShell";
import { useBookingStore } from "@/store/bookingStore";
import { getServiceBySlug } from "@/data/services";
import { getDoctorBySlug } from "@/data/doctors";

export default function AppointmentConfirmationPage() {
  const {
    serviceSlug,
    doctorSlug,
    selectedDate,
    selectedTime,
    patientName,
    referenceCode,
    resetBooking,
  } = useBookingStore();

  const service = getServiceBySlug(serviceSlug || "dental-examination");
  const doctor =
    doctorSlug && doctorSlug !== "any" ? getDoctorBySlug(doctorSlug) : null;

  return (
    <InnerPageShell>
      <section className="py-16 md:py-24">
        <div className="avenor-container max-w-2xl">
          <div className="rounded-[24px] bg-[#F6F8F9] p-8 md:p-12 space-y-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#103D48] text-white">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <p className="editorial-label text-[#167C8C]">
                PORTFOLIO DEMONSTRATION
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-[#17252B] md:text-4xl">
                Appointment Preview Complete
              </h1>
              <p className="text-sm leading-relaxed text-[#52636B]">
                No actual clinical appointment has been reserved. Below is your
                locally generated preview summary.
              </p>
            </div>

            <div className="divide-y divide-[#E2ECEF] rounded-2xl bg-white px-6 text-sm">
              <div className="flex justify-between py-3.5">
                <span className="text-[#52636B]">Reference</span>
                <span className="font-semibold text-[#103D48]">
                  {referenceCode || "AVN-DEMO-26"}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-[#52636B]">Service</span>
                <span className="font-semibold text-[#17252B]">
                  {service?.name || "Dental Examination"} (
                  {service?.durationMinutes || 30} min)
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-[#52636B]">Doctor</span>
                <span className="font-semibold text-[#17252B]">
                  {doctor ? doctor.name : "Any Available Doctor"}
                </span>
              </div>
              <div className="flex justify-between py-3.5">
                <span className="text-[#52636B]">Date &amp; Time</span>
                <span className="font-semibold text-[#17252B]">
                  {selectedDate || "Selected date"} at{" "}
                  {selectedTime || "Selected time"}
                </span>
              </div>
              {patientName && (
                <div className="flex justify-between py-3.5">
                  <span className="text-[#52636B]">Name</span>
                  <span className="font-semibold text-[#17252B]">
                    {patientName}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
              >
                <span>Return to Home</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2ECEF] bg-white px-6 py-3.5 text-sm font-semibold text-[#17252B] hover:bg-[#E5F2F5] transition-colors"
              >
                <span>Explore Services</span>
              </Link>
              <Link
                href="/appointments"
                onClick={() => resetBooking()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#103D48] px-3 py-3.5 hover:text-[#167C8C]"
              >
                <span>Start Another Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </InnerPageShell>
  );
}
