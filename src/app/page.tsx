import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeServicesSection } from "@/components/sections/HomeServicesSection";
import { HomeClinicIntroSection } from "@/components/sections/HomeClinicIntroSection";
import { CarePrinciplesStrip } from "@/components/sections/CarePrinciplesStrip";
import { HomeDoctorsSection } from "@/components/sections/HomeDoctorsSection";
import { HomeBookingPreviewSection } from "@/components/sections/HomeBookingPreviewSection";
import { HomePatientExperienceSection } from "@/components/sections/HomePatientExperienceSection";
import { HomeJournalSection } from "@/components/sections/HomeJournalSection";
import { FinalAppointmentCta } from "@/components/sections/FinalAppointmentCta";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <HeroSection />
        <HomeServicesSection />
        <HomeClinicIntroSection />
        <CarePrinciplesStrip />
        <HomeDoctorsSection />
        <HomeBookingPreviewSection />
        <HomePatientExperienceSection />
        <HomeJournalSection />
        <FinalAppointmentCta />
      </main>
      <SiteFooter />
    </div>
  );
}
