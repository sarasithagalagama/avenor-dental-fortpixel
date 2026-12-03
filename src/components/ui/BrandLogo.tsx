import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Minimal abstract tooth-inspired architectural mark */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={isLight ? "rgba(255,255,255,0.14)" : "#103D48"}
        />
        <path
          d="M12.2 11.5C10.4 11.5 9.2 13 9.2 15.1C9.2 18.8 11.1 24.8 13.4 24.8C14.7 24.8 15.3 21.8 18 21.8C20.7 21.8 21.3 24.8 22.6 24.8C24.9 24.8 26.8 18.8 26.8 15.1C26.8 13 25.6 11.5 23.8 11.5C21.9 11.5 20.3 12.6 18 12.6C15.7 12.6 14.1 11.5 12.2 11.5Z"
          stroke={isLight ? "#FFFFFF" : "#FFFFFF"}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-bold tracking-[0.08em] ${
            isLight ? "text-white" : "text-[#103D48]"
          }`}
        >
          AVENOR
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.18em] uppercase ${
              isLight ? "text-[#E5F2F5]" : "text-[#52636B]"
            }`}
          >
            Dental Studio
          </span>
        )}
      </span>
    </span>
  );
}
