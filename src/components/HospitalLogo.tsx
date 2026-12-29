import React from "react";
import Image from "next/image";

interface HospitalLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function HospitalLogo({
  variant = "dark",
  className = "",
}: HospitalLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#004D49]";
  const subtitleColor =
    variant === "light" ? "text-[#B8DDD3]" : "text-[#005450]/75";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/images/hospital-logo.png"
        alt="Sri Raj Trust Hospital Emblem"
        width={48}
        height={48}
        className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0"
        priority
      />
      <div className="flex flex-col leading-tight">
        <span
          className={`text-base sm:text-lg font-bold tracking-tight ${titleColor}`}
        >
          Sri Raj Trust
        </span>
        <span className={`text-[11px] font-medium ${subtitleColor}`}>
          Hospital &amp; Medical Institutes
        </span>
      </div>
    </div>
  );
}
