import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DENTAL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#103D48] text-white">
      <div className="avenor-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-[#E5F2F5]/90">
              {SITE_CONFIG.tagline} {SITE_CONFIG.supportingTagline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-[#E5F2F5]/75">
              {SITE_CONFIG.attribution.disclosure}
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5F2F5]/80">
              Dental Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              {DENTAL_SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#649FC8] transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic & Team */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5F2F5]/80">
              Clinic
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <Link href="/about" className="hover:text-[#649FC8] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/clinic" className="hover:text-[#649FC8] transition-colors">
                  Our Clinic
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-[#649FC8] transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link href="/patient-care" className="hover:text-[#649FC8] transition-colors">
                  Patient Care
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#649FC8] transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Appointments & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5F2F5]/80">
              Patient Access
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <Link
                  href="/appointments"
                  className="hover:text-[#649FC8] transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#649FC8] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#649FC8] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#649FC8] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#649FC8] transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#E5F2F5]/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AVENOR DENTAL. Portfolio Concept.</p>
          <p>
            <a
              href={SITE_CONFIG.attribution.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white hover:text-[#649FC8] transition-colors"
            >
              {SITE_CONFIG.attribution.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
