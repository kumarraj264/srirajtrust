"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { HOSPITAL_INFO } from "@/data/hospital";

export function HomeHeroText() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
      <h1 className="text-[clamp(1.75rem,1.2rem+2.6vw,3.5rem)] font-medium tracking-tight text-[#004D49] leading-[1.1] break-words">
        {isHi
          ? "पटना में संवेदनशील चिकित्सा सेवा और मेडिकल शिक्षा का केंद्र"
          : "Compassionate hospital care and medical education in Patna"}
      </h1>

      <p className="text-[clamp(0.9375rem,0.9rem+0.25vw,1.125rem)] text-[#004D49]/80 leading-relaxed max-w-xl">
        {isHi ? (
          <>
            मीठापुर, पटना में 1985 से <strong>24/7 इमरजेंसी एवं ट्रॉमा सेवा</strong>,
            14+ चिकित्सा विभाग और मान्यता प्राप्त नर्सिंग व पैरामेडिकल संस्थान।
          </>
        ) : (
          <>
            Serving Mithapur since 1985 with{" "}
            <strong>24/7 emergency &amp; trauma care</strong>, 14+ medical
            specialties, and Nursing &amp; Paramedical institutes.
          </>
        )}
      </p>

      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
        <Link
          href="/book-appointment"
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-7 py-3 rounded-full transition-colors text-sm sm:text-base"
        >
          {isHi ? "OPD अपॉइंटमेंट बुक करें" : "Book OPD Appointment"}
        </Link>
        <Link
          href="/nursing-paramedical"
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] bg-white hover:bg-[#EFF4F2] border border-[#005450]/25 text-[#004D49] font-semibold px-7 py-3 rounded-full transition-colors text-sm sm:text-base"
        >
          {isHi ? "नर्सिंग और पैरामेडिकल" : "Nursing & Paramedical"}
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs sm:text-sm font-semibold text-[#005450]">
        <a
          href={HOSPITAL_INFO.phones[0].href}
          className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[#003D3A]"
        >
          {isHi
            ? `24/7 हेल्पलाइन: ${HOSPITAL_INFO.phones[0].display}`
            : `24/7 Helpline: ${HOSPITAL_INFO.phones[0].display}`}
        </a>
        <Link
          href="/health-insurance-policy"
          className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[#003D3A]"
        >
          {isHi ? "कैशलेस बीमा सहायता डेस्क" : "Cashless Insurance Desk"}
        </Link>
        <a
          href={HOSPITAL_INFO.address.mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[#003D3A]"
        >
          {isHi ? "अस्पताल का रास्ता (Google Map)" : "Get Directions (Map)"}
        </a>
      </div>
    </div>
  );
}
