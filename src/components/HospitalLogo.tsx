import React from "react";
import Image from "next/image";

interface HospitalLogoProps {
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
}

export function HospitalLogo({
  variant = "dark",
  className = "",
  priority = false,
}: HospitalLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#004D49]";
  const subtitleColor =
    variant === "light" ? "text-[#B8DDD3]" : "text-[#005450]/75";

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full ${className}`}>
      <Image
        src="/images/hospital-logo.png"
        alt="Sri Raj Trust Hospital Emblem"
        width={48}
        height={48}
        className="w-9 h-9 sm:w-12 sm:h-12 object-contain shrink-0"
        priority={priority}
      />
      <div className="flex flex-col leading-tight min-w-0">
        <span
          className={`text-sm sm:text-lg font-bold tracking-tight ${titleColor}`}
        >
          Sri Raj Trust
        </span>
        <span className={`text-[11px] font-medium leading-tight break-words ${subtitleColor}`}>
          Hospital &amp; Medical Institutes
        </span>
      </div>
    </div>
  );
}
