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
      className={`relative w-full ${aspectClass} rounded-xl overflow-hidden bg-[#EFF4F2] border border-[#E5E3DC]`}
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
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#004D49]">
            Flagship Departments
          </h2>
          <span className="text-xs font-semibold text-[#005450]/75">
            24/7 Surgical &amp; Trauma Care
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {flagshipSpecialties.map((spec) => {
            const displayTitle = spec.flagshipTitle ?? spec.name;
            return (
              <article
                key={spec.id}
                id={spec.id}
                className="scroll-mt-24 group min-w-0 bg-white rounded-xl border border-[#E5E3DC] p-4 sm:p-5 shadow-xs hover:border-[#005450]/40 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-4 min-w-0">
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
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>

                  <div className="space-y-1.5 text-center min-w-0">
                    <div className="flex items-center justify-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-[#EFF4F2] text-[#005450] text-[11px] font-semibold">
                        {spec.category}
                      </span>
                    </div>
                    <h3 className="text-[clamp(1.125rem,1.02rem+0.5vw,1.375rem)] font-bold text-[#004D49] leading-snug break-words">
                      {displayTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed break-words">
                      {spec.shortSummary}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5E3DC]/70 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-center">
                  <Link
                    href={`/book-appointment?specialty=${encodeURIComponent(
                      spec.name
                    )}`}
                    className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
                  >
                    <span>Book OPD</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                  <span className="text-xs font-medium text-slate-500 break-words">
                    {spec.highlights[0]}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Responsive grid of remaining 12 departments (1 col mobile -> 2 col >=480px -> 3 col md -> 4 col lg) */}
      <ScrollReveal className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#004D49]">
            All Clinical Departments
          </h2>
          <span className="text-xs font-semibold text-[#005450]/75">
            {remainingSpecialties.length} Specialties
          </span>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {remainingSpecialties.map((spec) => (
            <article
              key={spec.id}
              id={spec.id}
              className="scroll-mt-24 group min-w-0 bg-white rounded-xl border border-[#E5E3DC] p-3.5 sm:p-4 shadow-xs hover:border-[#005450]/40 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-3 min-w-0">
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
                    aspectClass="aspect-[4/3]"
                  />
                </Link>

                <div className="space-y-1.5 text-center min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#004D49] leading-snug break-words">
                    {spec.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed break-words">
                    {spec.shortSummary}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-center">
                <Link
                  href={`/book-appointment?specialty=${encodeURIComponent(
                    spec.name
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full bg-[#EFF4F2] hover:bg-[#005450] text-[#005450] hover:text-white border border-[#DCE6E1] text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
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