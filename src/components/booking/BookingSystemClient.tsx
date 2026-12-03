"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
} from "lucide-react";
import { DENTAL_SERVICES, getServiceBySlug } from "@/data/services";
import { getDoctorsForService, getDoctorBySlug } from "@/data/doctors";
import { SITE_CONFIG } from "@/data/site";
import { useBookingStore } from "@/store/bookingStore";
import { generateSimulatedSlots, isDateUnavailable } from "@/lib/availability";
import { PhotographicFrame } from "@/components/ui/PhotographicFrame";

const STEPS = [
  { num: 1, label: "Service" },
  { num: 2, label: "Doctor" },
  { num: 3, label: "Date" },
  { num: 4, label: "Time" },
  { num: 5, label: "Details" },
  { num: 6, label: "Review" },
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function BookingSystemClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);

  const {
    serviceSlug,
    doctorSlug,
    selectedDate,
    selectedTime,
    patientName,
    patientEmail,
    patientPhone,
    setService,
    setDoctor,
    setDate,
    setTime,
    setPatientDetails,
    generateReference,
  } = useBookingStore();

  // Sync URL query params (?service=...&doctor=...)
  useEffect(() => {
    const svc = searchParams.get("service");
    const doc = searchParams.get("doctor");
    if (svc && getServiceBySlug(svc)) {
      setService(svc);
    }
    if (doc && getDoctorBySlug(doc)) {
      setDoctor(doc);
    }
  }, [searchParams, setService, setDoctor]);

  const activeService =
    getServiceBySlug(serviceSlug || "dental-examination") || DENTAL_SERVICES[0];
  const compatibleDoctors = useMemo(
    () => getDoctorsForService(activeService.slug),
    [activeService.slug]
  );
  const activeDoctor =
    doctorSlug && doctorSlug !== "any" ? getDoctorBySlug(doctorSlug) : null;

  // Calendar month state
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    // Monday-first offset
    const startOffset = (firstDay.getDay() + 6) % 7;
    const days: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(new Date(year, month, d));
    }
    return days;
  }, [viewMonth]);

  const timeSlots = useMemo(() => {
    if (!selectedDate) return [];
    return generateSimulatedSlots(
      selectedDate,
      activeService.durationMinutes,
      doctorSlug
    );
  }, [selectedDate, activeService.durationMinutes, doctorSlug]);

  const handleUseSampleDetails = () => {
    setPatientDetails({
      patientName: "Alex Taylor",
      patientEmail: "alex.taylor@example.com",
      patientPhone: "+44 20 7946 0000",
    });
  };

  const handleConfirmPreview = () => {
    generateReference();
    router.push("/appointment-confirmation");
  };

  const canProceed = () => {
    if (step === 1) return Boolean(serviceSlug);
    if (step === 2) return Boolean(doctorSlug);
    if (step === 3) return Boolean(selectedDate);
    if (step === 4) return Boolean(selectedTime);
    if (step === 5) return patientName.trim().length >= 2;
    return true;
  };

  return (
    <div className="space-y-8">
      {/* Stepper */}
      <nav aria-label="Booking steps" className="overflow-x-auto pb-2">
        <ol className="flex min-w-max items-center gap-2 sm:gap-3">
          {STEPS.map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return (
              <li key={s.num}>
                <button
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  disabled={s.num > step}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "bg-[#103D48] text-white"
                      : isDone
                        ? "bg-[#E5F2F5] text-[#103D48] hover:bg-[#d5eaef]"
                        : "bg-[#F6F8F9] text-[#6C7D85] cursor-not-allowed"
                  }`}
                >
                  <span>0{s.num}</span>
                  <span>{s.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive Step Content */}
        <div className="lg:col-span-8 rounded-[24px] bg-[#F6F8F9] p-6 md:p-8 space-y-6">
          {/* STEP 01: SERVICE */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <p className="editorial-label text-[#167C8C]">STEP 01</p>
                <h2 className="mt-1 text-2xl font-semibold text-[#17252B]">
                  Choose a dental service
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DENTAL_SERVICES.map((service) => {
                  const selected = activeService.slug === service.slug;
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => setService(service.slug)}
                      className={`group flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-[#103D48] bg-white shadow-sm ring-1 ring-[#103D48]"
                          : "border-[#E2ECEF] bg-white/80 hover:bg-white"
                      }`}
                    >
                      <PhotographicFrame
                        src={service.image}
                        alt={service.imageAlt}
                        className="h-20 w-20 shrink-0 rounded-xl"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#17252B]">
                            {service.name}
                          </span>
                          {selected && (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#103D48] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-medium text-[#167C8C]">
                          {service.durationMinutes} min consultation
                        </p>
                        <p className="line-clamp-2 text-xs text-[#52636B]">
                          {service.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 02: DOCTOR */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <p className="editorial-label text-[#167C8C]">STEP 02</p>
                <h2 className="mt-1 text-2xl font-semibold text-[#17252B]">
                  Select a doctor
                </h2>
                <p className="mt-1 text-sm text-[#52636B]">
                  Showing practitioners associated with {activeService.name}.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDoctor("any")}
                  className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                    doctorSlug === "any" || !doctorSlug
                      ? "border-[#103D48] bg-white shadow-sm ring-1 ring-[#103D48]"
                      : "border-[#E2ECEF] bg-white/80 hover:bg-white"
                  }`}
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#E5F2F5] text-[#103D48]">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#17252B]">
                      Any Available Doctor
                    </p>
                    <p className="text-xs text-[#52636B]">
                      Earliest compatible practitioner
                    </p>
                  </div>
                </button>

                {compatibleDoctors.map((doc) => {
                  const selected = doctorSlug === doc.slug;
                  return (
                    <button
                      key={doc.slug}
                      type="button"
                      onClick={() => setDoctor(doc.slug)}
                      className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-[#103D48] bg-white shadow-sm ring-1 ring-[#103D48]"
                          : "border-[#E2ECEF] bg-white/80 hover:bg-white"
                      }`}
                    >
                      <PhotographicFrame
                        src={doc.image}
                        alt={doc.imageAlt}
                        className="h-16 w-16 shrink-0 rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#17252B]">
                          {doc.name}
                        </p>
                        <p className="text-xs text-[#52636B]">{doc.focus}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 03: DATE */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="editorial-label text-[#167C8C]">STEP 03</p>
                  <h2 className="mt-1 text-2xl font-semibold text-[#17252B]">
                    Choose a date
                  </h2>
                </div>
                <span className="text-xs font-medium text-[#52636B]">
                  Timezone: {SITE_CONFIG.timezone}
                </span>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-[#E2ECEF]">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[#17252B]">
                    {viewMonth.toLocaleString("en-GB", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous month"
                      onClick={() =>
                        setViewMonth(
                          new Date(
                            viewMonth.getFullYear(),
                            viewMonth.getMonth() - 1,
                            1
                          )
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2ECEF] text-[#17252B] hover:bg-[#F6F8F9]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next month"
                      onClick={() =>
                        setViewMonth(
                          new Date(
                            viewMonth.getFullYear(),
                            viewMonth.getMonth() + 1,
                            1
                          )
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2ECEF] text-[#17252B] hover:bg-[#F6F8F9]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#52636B] mb-2">
                  {WEEKDAYS.map((d) => (
                    <div key={d} className="py-1">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {calendarDays.map((date, idx) => {
                    if (!date) return <div key={`empty-${idx}`} />;
                    const disabled = isDateUnavailable(date, doctorSlug);
                    const iso = `${date.getFullYear()}-${String(
                      date.getMonth() + 1
                    ).padStart(2, "0")}-${String(date.getDate()).padStart(
                      2,
                      "0"
                    )}`;
                    const isSelected = selectedDate === iso;

                    return (
                      <button
                        key={iso}
                        type="button"
                        disabled={disabled}
                        onClick={() => setDate(iso)}
                        className={`h-11 rounded-xl text-sm font-medium transition-colors ${
                          isSelected
                            ? "bg-[#103D48] text-white font-semibold"
                            : disabled
                              ? "text-[#C0CCD0] cursor-not-allowed"
                              : "text-[#17252B] hover:bg-[#E5F2F5]"
                        }`}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 04: TIME */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <p className="editorial-label text-[#167C8C]">STEP 04</p>
                <h2 className="mt-1 text-2xl font-semibold text-[#17252B]">
                  Choose a time
                </h2>
                <p className="mt-1 text-xs text-[#52636B]">
                  Displayed availability is illustrative for{" "}
                  {activeService.durationMinutes}-minute consultations within
                  09:00–17:00 ({SITE_CONFIG.timezone}).
                </p>
              </div>

              {timeSlots.length === 0 ? (
                <div className="rounded-2xl bg-white p-6 text-sm text-[#52636B]">
                  No demonstration slots available on this date. Please choose
                  another date.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setTime(slot.time)}
                        className={`rounded-xl border py-3 px-3 text-sm font-semibold transition-colors ${
                          isSelected
                            ? "border-[#103D48] bg-[#103D48] text-white"
                            : !slot.available
                              ? "border-[#E2ECEF] bg-[#F6F8F9] text-[#B0BEC4] line-through cursor-not-allowed"
                              : "border-[#E2ECEF] bg-white text-[#17252B] hover:border-[#167C8C] hover:bg-[#E5F2F5]"
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* STEP 05: PATIENT DETAILS */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="editorial-label text-[#167C8C]">STEP 05</p>
                  <h2 className="mt-1 text-2xl font-semibold text-[#17252B]">
                    Your details
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleUseSampleDetails}
                  className="rounded-full bg-[#E5F2F5] px-4 py-2 text-xs font-semibold text-[#103D48] hover:bg-[#d5eaef]"
                >
                  Use Sample Details
                </button>
              </div>

              <p className="text-xs text-[#52636B]">
                Demonstration only. Do not enter medical records, insurance
                numbers, or sensitive health information. Details are not stored.
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={patientName}
                    onChange={(e) =>
                      setPatientDetails({
                        patientName: e.target.value,
                        patientEmail,
                        patientPhone,
                      })
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={patientEmail}
                      onChange={(e) =>
                        setPatientDetails({
                          patientName,
                          patientEmail: e.target.value,
                          patientPhone,
                        })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={patientPhone}
                      onChange={(e) =>
                        setPatientDetails({
                          patientName,
                          patientEmail,
                          patientPhone: e.target.value,
                        })
                      }
                      placeholder="+44 20 7946 0000"
                      className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 06: REVIEW */}
          {step === 6 && (
            <div className="space-y-6">
              <div>
                <p className="editorial-label text-[#167C8C]">STEP 06</p>
                <h2 className="mt-1 text-2xl font-semibold text-[#17252B]">
                  Review appointment
                </h2>
              </div>

              <div className="divide-y divide-[#E2ECEF] rounded-2xl bg-white px-6">
                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-xs text-[#52636B]">Service</p>
                    <p className="text-sm font-semibold text-[#17252B]">
                      {activeService.name} ({activeService.durationMinutes} min)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-semibold text-[#167C8C] hover:underline"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-xs text-[#52636B]">Doctor</p>
                    <p className="text-sm font-semibold text-[#17252B]">
                      {activeDoctor
                        ? activeDoctor.name
                        : "Any Available Doctor"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-semibold text-[#167C8C] hover:underline"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-xs text-[#52636B]">Date &amp; Time</p>
                    <p className="text-sm font-semibold text-[#17252B]">
                      {selectedDate} at {selectedTime}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-[#167C8C] hover:underline"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-xs text-[#52636B]">Patient Name</p>
                    <p className="text-sm font-semibold text-[#17252B]">
                      {patientName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="text-xs font-semibold text-[#167C8C] hover:underline"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#E5F2F5] p-4 text-xs leading-relaxed text-[#103D48]">
                This appointment experience is for portfolio demonstration
                purposes. No real clinical appointment will be reserved.
              </div>
            </div>
          )}

          {/* Step Navigation Controls */}
          <div className="flex items-center justify-between border-t border-[#E2ECEF] pt-6">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2ECEF] bg-white px-5 py-3 text-sm font-semibold text-[#17252B] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            {step < 6 ? (
              <button
                type="button"
                disabled={!canProceed()}
                onClick={() => setStep((s) => Math.min(6, s + 1))}
                className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#167C8C] disabled:opacity-40"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmPreview}
                className="inline-flex items-center gap-2 rounded-full bg-[#103D48] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#167C8C]"
              >
                <span>Preview Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Sticky Appointment Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-[24px] bg-[#103D48] p-7 text-white space-y-6">
            <p className="editorial-label text-[#E5F2F5]/80">
              APPOINTMENT SUMMARY
            </p>
            <h3 className="text-xl font-semibold text-white">
              {activeService.name}
            </h3>

            <div className="space-y-4 border-t border-white/15 pt-5 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[#E5F2F5]/80">
                  <User className="h-4 w-4" /> Doctor
                </span>
                <span className="font-semibold text-white">
                  {activeDoctor ? activeDoctor.name : "Any Available"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[#E5F2F5]/80">
                  <Clock className="h-4 w-4" /> Duration
                </span>
                <span className="font-semibold text-white">
                  {activeService.durationMinutes} min
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[#E5F2F5]/80">
                  <CalendarIcon className="h-4 w-4" /> Date
                </span>
                <span className="font-semibold text-white">
                  {selectedDate || "—"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#E5F2F5]/80">Time</span>
                <span className="font-semibold text-white">
                  {selectedTime || "—"}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
