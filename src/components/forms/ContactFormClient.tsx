"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  category: z.string().min(1, "Please select an enquiry category."),
  message: z.string().min(10, "Please enter a brief general message."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactFormClient() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "General Enquiry",
      message: "",
    },
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[24px] bg-[#E5F2F5] p-8 md:p-10 space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#103D48] text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-semibold text-[#103D48]">
          Demonstration Enquiry Received
        </h2>
        <p className="text-sm leading-relaxed text-[#52636B]">
          Thank you for testing the AVENOR DENTAL contact interface. Because
          this is a portfolio concept, no message was transmitted and no real
          clinic was contacted.
        </p>
        <button
          type="button"
          onClick={() => {
            reset();
            setSubmitted(false);
          }}
          className="rounded-full bg-[#103D48] px-6 py-3 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors"
        >
          Send Another Preview
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[24px] bg-[#F6F8F9] p-6 md:p-10 space-y-5"
    >
      <div className="rounded-xl bg-[#E5F2F5] p-4 text-xs leading-relaxed text-[#103D48]">
        <strong>Portfolio Demonstration:</strong> This form does not contact a
        real dental clinic. Please do not enter personal medical or sensitive
        health information.
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          {...register("name")}
          placeholder="Your name"
          className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          {...register("email")}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-category"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
        >
          General Enquiry Category
        </label>
        <select
          id="contact-category"
          {...register("category")}
          className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
        >
          <option value="General Enquiry">General Enquiry</option>
          <option value="Appointment Information">Appointment Information</option>
          <option value="Clinic & Accessibility">Clinic & Accessibility</option>
          <option value="FortPixel Portfolio">FortPixel Portfolio</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#52636B]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          {...register("message")}
          placeholder="How can we help?"
          className="w-full rounded-xl border border-[#E2ECEF] bg-white px-4 py-3 text-sm text-[#17252B] focus:border-[#167C8C] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#103D48] px-6 py-4 text-sm font-semibold text-white hover:bg-[#167C8C] transition-colors sm:w-auto"
      >
        Preview Enquiry
      </button>
    </form>
  );
}
