import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  size?: "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  size = "md",
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";
  const heightClass = compact
    ? "h-10"
    : size === "lg"
      ? "h-14 md:h-16"
      : "h-12 md:h-14";

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/avenor-logo.png"
        alt="AVENOR DENTAL — Modern Dentistry & Smile Care"
        className={`w-auto object-contain ${heightClass} ${
          isLight ? "brightness-0 invert" : ""
        }`}
      />
    </span>
  );
}
