"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Window-scroll-driven hero story for Sri Raj Trust Hospital & Nursing/Paramedical Institute.
 * Uses responsive flexbox inside a sticky viewport so text, CTA, and cards never overlap
 * at any viewport width, while normal page scrolling smoothly plays the story and continues
 * into the sections below.
 */
export interface FlooLandingScrollProps {
  className?: string;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

export function FlooLandingScroll({ className = "" }: FlooLandingScrollProps) {
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = trackRef.current;
      const sticky = stickyRef.current;
      if (!el || !sticky) return;
      const rect = el.getBoundingClientRect();
      const topOffset = window.innerWidth >= 640 ? 80 : 72;
      const total = Math.max(1, el.offsetHeight - sticky.offsetHeight);
      const scrolled = clamp01((topOffset - rect.top) / total);
      setProgress(scrolled);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const heroFade = 1 - easeOut(range(progress, 0.04, 0.28));
  const heroLift = -40 * easeOut(range(progress, 0.04, 0.3));
  const storyReveal = easeOut(range(progress, 0.28, 0.56));
  const bgFade = 1 - easeOut(range(progress, 0.65, 1.0));

  return (
    <section
      ref={trackRef}
      className={`relative h-[145dvh] lg:h-[160vh] bg-white ${className}`}
    >
      <div
        ref={stickyRef}
        className="sticky top-18 sm:top-20 h-[calc(100dvh-8rem)] sm:h-[calc(100dvh-8.5rem)] lg:h-[calc(100vh-5rem)] w-full overflow-hidden bg-white"
      >
        {/* Phase 1: Full-bleed background photo + gradient overlay that fades out smoothly at end of scroll */}
        <div className="relative h-full w-full overflow-hidden flex items-end md:items-center">
          <div
            className="absolute inset-0 w-full overflow-hidden bg-[#003D3A] transition-transform duration-150 will-change-transform"
            style={{
              opacity: bgFade,
              transform: `scale(${(1 + 0.04 * range(progress, 0, 0.35)).toFixed(4)})`,
            }}
          >
            <Image
              src="/images/nursing-students-hero.webp"
              alt="Sri Raj Nursing and Paramedical Students"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_20%]"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#002D2A]/95 via-[#003D3A]/80 to-[#003D3A]/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#002D2A]/95 via-[#003D3A]/55 to-[#002D2A]/15 md:from-[#002D2A]/75 md:via-transparent md:to-[#002D2A]/25"
            />
          </div>

          <div
            className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-20 md:py-0 flex flex-col justify-end md:justify-center gap-4 sm:gap-5"
            style={{
              opacity: heroFade,
              transform: `translateY(${heroLift.toFixed(1)}px)`,
              pointerEvents: heroFade < 0.15 ? "none" : "auto",
            }}
          >
            <h1 className="max-w-2xl text-3xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.08] tracking-tight drop-shadow-sm">
              Compassionate Care &amp; Clinical Nursing Education In Patna.
            </h1>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/nursing-paramedical"
                className="inline-flex items-center justify-center rounded-full bg-[#FFC776] hover:bg-[#f7b95e] text-[#004D49] font-bold px-6 py-3 text-sm sm:text-base shadow-md transition-colors"
              >
                Explore 15 Courses
              </Link>
              <Link
                href="/book-appointment"
                className="inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-6 py-3 text-sm sm:text-base backdrop-blur-xs transition-colors"
              >
                Book OPD
              </Link>
            </div>
          </div>
        </div>

        {/* Phase 2: Scroll-Revealed Integrated Campus Story Cards hovering over the Hero Photo */}
        <div
          className="absolute inset-0 z-20 overflow-hidden flex flex-col justify-center py-4 lg:py-0"
          style={{
            opacity: storyReveal,
            transform: `translateY(${((1 - storyReveal) * 32).toFixed(1)}px)`,
            pointerEvents: storyReveal < 0.25 ? "none" : "auto",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#002D2A]/45 backdrop-blur-[2px]"
            style={{ opacity: bgFade }}
          />
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2
                className={`text-xl sm:text-4xl font-medium transition-colors duration-300 ${
                  bgFade > 0.45 ? "text-white drop-shadow-md" : "text-[#004D49]"
                }`}
              >
                One integrated campus for care &amp; training
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch">
              {/* Left Card: Nursing & Paramedical */}
              <div className="lg:col-span-6 bg-white/95 backdrop-blur-md rounded-xl border border-[#E5E3DC] p-4 sm:p-7 flex flex-col justify-between text-center shadow-xl">
                <div className="space-y-2 sm:space-y-3">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#005450]">
                    Nursing &amp; Paramedical (15) &bull; Est. 2013
                  </p>
                  <h3 className="text-lg sm:text-3xl font-medium text-[#004D49] leading-tight">
                    &ldquo;Least Investment,
                    <span className="block">Best Performance&rdquo;</span>
                  </h3>
                  <p className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
                    GNM, ANM, B.Sc. Nursing, BOTT (4 Years), BMLT, BPT, and
                    Diploma programs with daily practicals in our own hospital,
                    separate boys &amp; girls hostels, and Bihar Student Credit
                    Card (BSCC) support.
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#E5E3DC] flex flex-wrap justify-center gap-2.5 sm:gap-3">
                  <Link
                    href="/nursing-paramedical"
                    className="inline-flex items-center justify-center rounded-full bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm transition-colors"
                  >
                    Apply for Admission
                  </Link>
                  <Link
                    href="/nursing-paramedical"
                    className="inline-flex items-center justify-center rounded-full border border-[#DCE6E1] hover:bg-[#EFF4F2] text-[#004D49] font-semibold px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm transition-colors"
                  >
                    View All 15 Courses
                  </Link>
                </div>
              </div>

              {/* Right Card: 24/7 Hospital Care */}
              <div className="lg:col-span-6 bg-white/95 backdrop-blur-md rounded-xl border border-[#E5E3DC] p-4 sm:p-7 flex flex-col justify-between text-center shadow-xl">
                <div className="space-y-2 sm:space-y-3">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#005450]">
                    24/7 Hospital Care (14+) &bull; Est. 1985
                  </p>
                  <h3 className="text-lg sm:text-3xl font-medium text-[#004D49] leading-tight">
                    Round-the-Clock Surgical &amp; Trauma Care
                  </h3>
                  <p className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
                    24/7 Trauma &amp; Emergency, General &amp; Laparoscopic
                    Surgery, Orthopedics, Maternity, and In-House Pathology
                    &amp; Pharmacy with 20 specialist doctors.
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#E5E3DC] flex flex-wrap justify-center gap-2.5 sm:gap-3">
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center justify-center rounded-full bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm transition-colors"
                  >
                    Book OPD Appointment
                  </Link>
                  <Link
                    href="/specialties"
                    className="inline-flex items-center justify-center rounded-full border border-[#DCE6E1] hover:bg-[#EFF4F2] text-[#004D49] font-semibold px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm transition-colors"
                  >
                    Explore Specialties
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FlooLandingScroll;
