"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

interface TicketImageProps {
  src?: string;
  alt: string;
  gradientFallback: string;
  className?: string;
}

export default function TicketImage({
  src,
  alt,
  gradientFallback,
  className = "",
}: TicketImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${gradientFallback} p-6 text-center text-white ${className}`}
      >
        <Sparkles className="mb-2 h-8 w-8 opacity-85" />
        <span className="text-sm font-semibold tracking-wide opacity-95">
          {alt}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
