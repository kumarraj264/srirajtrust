"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SPECIALTIES, type Specialty } from "@/data/specialties";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

function SpecialtyCardImage({
  src,
  fallback,
  alt,
  aspectClass,
}: {
  src: string;
  fallback: string;
  alt: string;
  aspectClass: string;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div
      className={`relative w-full ${aspectClass} rounded-none md:rounded-xl overflow-hidden bg-[#EFF4F2] md:border md:border-[#E5E3DC]`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#EFF4F2] animate-pulse"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          const img = e.currentTarget;
          if (
            typeof window !== "undefined" &&
            img.src !== window.location.origin + fallback
          ) {
            img.src = fallback;
          } else {
            setLoaded(true);
          }
        }}
        className="relative w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-300"
      />
    </div>
  );
}

const FLAGSHIP_ORDER = ["polytrauma", "general-surgery"] as const;

export function SpecialtiesDirectory() {
  const flagshipSpecialties: Specialty[] = FLAGSHIP_ORDER.map((id) =>
    SPECIALTIES.find((s) => s.id === id)
  ).filter((s): s is Specialty => Boolean(s));

  const remainingSpecialties = SPECIALTIES.filter(
    (s) => !FLAGSHIP_ORDER.includes(s.id as (typeof FLAGSHIP_ORDER)[number])
  );

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Flagship 2-column row */}
      <ScrollReveal className="space-y-4">
        <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
          <span className="md:hidden text-xs font-medium text-[#00241C] uppercase tracking-wider">
            Flagship Departments
          </span>
          <h2 className="hidden md:block text-lg sm:text-xl font-bold text-[#004D49]">
            Flagship Departments
          </h2>
          <span className="text-[1.375rem] md:text-xs font-bold md:font-semibold text-[#1A1C1B] md:text-[#005450]/75">
            24/7 Surgical &amp; Trauma Care
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
          {flagshipSpecialties.map((spec) => {
            const displayTitle = spec.flagshipTitle ?? spec.name;
            const isCritical = spec.id === "polytrauma";
            return (
              <article
                key={spec.id}
                id={spec.id}
                className="scroll-mt-24 group min-w-0 bg-white rounded-xl border border-[#C0C8C4] md:border-[#E5E3DC] p-0 md:p-5 overflow-hidden shadow-xs hover:border-[#005450]/40 hover:shadow-md transition-all flex flex-col justify-between gap-0 md:gap-4"
              >
                <div className="space-y-0 md:space-y-4 min-w-0">
                  <Link
                    href={`/book-appointment?specialty=${encodeURIComponent(
                      spec.name
                    )}`}
                    className="block"
                  >
                    <SpecialtyCardImage
                      src={spec.image}
                      fallback={spec.fallback}
                      alt={displayTitle}
                      aspectClass="h-44 md:h-auto md:aspect-[16/10]"
                    />
                  </Link>

                  <div className="p-4 pb-2 md:p-0 space-y-1.5 text-center min-w-0">
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full md:rounded-md text-[11px] font-semibold uppercase md:normal-case ${
                          isCritical
                            ? "bg-[#FFDAD6] text-[#410002] md:bg-[#EFF4F2] md:text-[#005450]"
                            : "bg-[#F3F4F1] text-[#00241C] md:bg-[#EFF4F2] md:text-[#005450]"
                        }`}
                      >
                        {spec.category}
                      </span>
                    </div>
                    <h3 className="text-[clamp(1.125rem,1.02rem+0.5vw,1.375rem)] font-bold text-[#1A1C1B] md:text-[#004D49] leading-snug break-words">
                      {displayTitle}
                    </h3>
                    <p className="text-sm text-[#404945] md:text-slate-600 leading-relaxed break-words">
                      {spec.shortSummary}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 md:px-0 md:pb-0 md:pt-3 md:border-t md:border-[#E5E3DC]/70 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-center">
                  <Link
                    href={`/book-appointment?specialty=${encodeURIComponent(
                      spec.name
                    )}`}
                    className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] bg-[#00241C] md:bg-[#005450] hover:bg-[#003D3A] text-white text-xs sm:text-sm font-bold md:font-semibold px-5 py-2.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
                  >
                    <span>Book OPD</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                  <span className="text-xs font-medium text-[#404945] md:text-slate-500 break-words">
                    {spec.highlights[0]}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Responsive grid of remaining 12 departments (1 col mobile -> 3 col md -> 4 col lg) */}
      <ScrollReveal className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[1.375rem] md:text-xl font-bold text-[#1A1C1B] md:text-[#004D49]">
            All Clinical Departments
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#C0C8C4] md:border-transparent md:bg-transparent text-xs font-medium md:font-semibold text-[#1A1C1B] md:text-[#005450]/75 shrink-0">
            {remainingSpecialties.length} Specialties
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {remainingSpecialties.map((spec) => (
            <article
              key={spec.id}
              id={spec.id}
              className="scroll-mt-24 group min-w-0 bg-white rounded-xl border border-[#C0C8C4] md:border-[#E5E3DC] p-0 md:p-4 overflow-hidden shadow-xs hover:border-[#005450]/40 hover:shadow-md transition-all flex flex-col justify-between gap-0 md:gap-3"
            >
              <div className="space-y-0 md:space-y-3 min-w-0">
                <Link
                  href={`/book-appointment?specialty=${encodeURIComponent(
                    spec.name
                  )}`}
                  className="block"
                >
                  <SpecialtyCardImage
                    src={spec.image}
                    fallback={spec.fallback}
                    alt={spec.name}
                    aspectClass="h-40 md:h-auto md:aspect-[4/3]"
                  />
                </Link>

                <div className="p-4 pb-2 md:p-0 space-y-1.5 text-center min-w-0">
                  <h3 className="text-base font-bold text-[#1A1C1B] md:text-[#004D49] leading-snug break-words">
                    {spec.name}
                  </h3>
                  <p className="text-xs text-[#404945] md:text-slate-600 leading-relaxed break-words">
                    {spec.shortSummary}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1 md:px-0 md:pb-0 md:pt-2 md:border-t md:border-slate-100 flex justify-center">
                <Link
                  href={`/book-appointment?specialty=${encodeURIComponent(
                    spec.name
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 w-full md:w-auto min-h-[40px] md:min-h-[44px] px-4 py-2 rounded-full bg-[#F9FAF7] md:bg-[#EFF4F2] hover:bg-[#005450] text-[#1A1C1B] md:text-[#005450] hover:text-white border border-[#C0C8C4] md:border-[#DCE6E1] text-xs sm:text-sm font-bold md:font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
                >
                  <span>Book OPD</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}