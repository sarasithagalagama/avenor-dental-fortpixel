"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NAV_LINKS } from "@/data/site";

interface SiteHeaderProps {
  /** True on the homepage where the initial header sits inside the hero photograph */
  heroOverlay?: boolean;
}

export function SiteHeader({ heroOverlay = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!heroOverlay) return;
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroOverlay]);

  const showStickyWhite = !heroOverlay || scrolledPastHero;

  return (
    <>
      <header
        className={
          showStickyWhite
            ? "fixed top-0 left-0 right-0 z-50 border-b border-[#E2ECEF] bg-white transition-colors duration-200"
            : "absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-[#0B2A32]/75 via-[#0B2A32]/35 to-transparent"
        }
      >
        <div className="avenor-container flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="AVENOR DENTAL Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167C8C] rounded-lg"
          >
            <BrandLogo variant={showStickyWhite ? "dark" : "light"} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium transition-colors ${
                    showStickyWhite
                      ? isActive
                        ? "text-[#103D48] font-semibold"
                        : "text-[#17252B] hover:text-[#167C8C]"
                      : isActive
                        ? "text-white font-semibold"
                        : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/appointments"
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                showStickyWhite
                  ? "bg-[#103D48] text-white hover:bg-[#167C8C]"
                  : "bg-[#F8FAFB] text-[#103D48] hover:bg-white shadow-sm"
              }`}
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                showStickyWhite
                  ? "bg-[#E5F2F5] text-[#103D48] hover:bg-[#d5eaef]"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#103D48] text-white lg:hidden"
        >
          <div className="avenor-container flex h-20 items-center justify-between">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <BrandLogo variant="light" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="avenor-container flex flex-1 flex-col justify-center gap-5 py-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-semibold tracking-tight text-white hover:text-[#E5F2F5]"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/appointments"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-[#103D48]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>

          <div className="avenor-container border-t border-white/15 py-5 text-xs text-[#E5F2F5]/80">
            AVENOR DENTAL — Modern Dentistry &amp; Smile Care
          </div>
        </div>
      )}
    </>
  );
}
