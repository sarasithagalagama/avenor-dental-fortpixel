"use client";

import React, { useState } from "react";

interface PhotographicFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function PhotographicFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
}: PhotographicFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#103D48] ${className}`}>
      {!hasError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#103D48] via-[#145361] to-[#167C8C] p-6 text-center"
        >
          <div className="max-w-xs space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5F2F5]/80">
              Avenor Dental Photography
            </p>
            <p className="text-xs leading-relaxed text-white/75">{alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
