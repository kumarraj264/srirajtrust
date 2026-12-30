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
  const [progress, setProgress] = useState(0);
  const [manualTab, setManualTab] = useState<"nursing" | "hospital" | null>(
    null
  );

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = clamp01(-rect.top / total);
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

  const heroFade = 1 - easeOut(range(progress, 0.04, 0.24));
  const heroLift = -40 * easeOut(range(progress, 0.04, 0.26));
  const storyReveal = easeOut(range(progress, 0.26, 0.44));
  const tabSwitch = easeOut(range(progress, 0.62, 0.72));
  const activeTab: "nursing" | "hospital" =
    manualTab ?? (tabSwitch > 0.5 ? "hospital" : "nursing");

  const scrollToStoryPoint = (
    targetProgress: number,
    tab: "nursing" | "hospital"
  ) => {
    setManualTab(tab);
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const top = el.offsetTop + total * targetProgress;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={trackRef}
      className={`relative h-[190vh] sm:h-[210vh] bg-[#F8F7F4] ${className}`}
    >
      <div className="sticky top-18 sm:top-20 h-[calc(100vh-4.5rem)] sm:h-[calc(100vh-5rem)] w-full overflow-hidden bg-[#003D3A]">
        {/* Full-bleed Hero Background */}
        <div
          className="absolute inset-0 transition-transform duration-150 will-change-transform"
          style={{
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
            className="absolute inset-0 bg-gradient-to-r from-[#002D2A]/95 via-[#003D3A]/80 to-[#003D3A]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#002D2A]/75 via-transparent to-[#002D2A]/25"
          />
        </div>

        {/* Phase 1: Left-Aligned Hero Copy + Institute Bar (Flexbox — zero overlap) */}
        <div
          className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center gap-4 sm:gap-5"
          style={{
            opacity: heroFade,
            transform: `translateY(${heroLift.toFixed(1)}px)`,
            pointerEvents: heroFade < 0.15 ? "none" : "auto",
          }}
        >
          <span className="inline-flex w-fit items-center px-3.5 py-1.5 rounded-full bg-white/95 border border-[#DCE6E1] text-[#005450] text-xs font-bold shadow-sm">
            Hospital Est. 1985 &bull; Nursing &amp; Paramedical Est. 2013
          </span>

          <h1 className="max-w-2xl text-3xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.08] tracking-tight drop-shadow-sm">
            Compassionate care &amp; clinical nursing education in Patna.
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

          <div className="mt-2 max-w-xl rounded-xl bg-white/95 backdrop-blur-md border border-[#DCE6E1] px-4 py-3.5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#004D49]">
                Sri Raj Nursing &amp; Paramedical Institute &bull; Est. 2013
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                Least Investment, Best Performance &bull; Hostels &amp; BSCC
                Loan
              </p>
            </div>
            <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-[#EFF4F2] text-[#005450] text-xs font-bold shrink-0">
              15 Courses
            </span>
          </div>
        </div>

        {/* Phase 2: Scroll-Revealed Integrated Campus Story Panels */}
        <div
          className="absolute inset-0 z-20 bg-[#F8F7F4]/95 backdrop-blur-md flex flex-col justify-center"
          style={{
            opacity: storyReveal,
            transform: `translateY(${((1 - storyReveal) * 28).toFixed(1)}px)`,
            pointerEvents: storyReveal < 0.25 ? "none" : "auto",
          }}
        >
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-medium text-[#004D49]">
                One integrated campus for care &amp; training
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Story Panel */}
              <div className="lg:col-span-6 bg-white rounded-xl border border-[#E5E3DC] p-5 sm:p-7 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex flex-wrap gap-2 border-b border-[#E5E3DC] pb-4">
                    <button
                      type="button"
                      onClick={() => scrollToStoryPoint(0.48, "nursing")}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                        activeTab === "nursing"
                          ? "bg-[#005450] text-white"
                          : "bg-[#F8F7F4] text-[#004D49] hover:bg-[#EFF4F2]"
                      }`}
                    >
                      Nursing &amp; Paramedical (15)
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToStoryPoint(0.82, "hospital")}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                        activeTab === "hospital"
                          ? "bg-[#005450] text-white"
                          : "bg-[#F8F7F4] text-[#004D49] hover:bg-[#EFF4F2]"
                      }`}
                    >
                      24/7 Hospital Care (14+)
                    </button>
                  </div>

                  {activeTab === "nursing" ? (
                    <div className="mt-5 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#005450]">
                        Est. 2013 &bull; Mithapur, Patna
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-medium text-[#004D49]">
                        &ldquo;Least Investment, Best Performance&rdquo;
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        GNM, ANM, B.Sc. Nursing, BOTT (4 Years), BMLT, BPT, and
                        Diploma programs with daily practicals in our own
                        hospital, separate boys &amp; girls hostels, and Bihar
                        Student Credit Card (BSCC) support.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#005450]">
                        Est. 1985 &bull; 24/7 Multispecialty
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-medium text-[#004D49]">
                        Round-the-Clock Surgical &amp; Trauma Care
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        24/7 Trauma &amp; Emergency, General &amp; Laparoscopic
                        Surgery, Orthopedics, Maternity, and In-House
                        Pathology &amp; Pharmacy with 20 specialist doctors.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E3DC] flex flex-wrap gap-3">
                  <Link
                    href={
                      activeTab === "nursing"
                        ? "/nursing-paramedical"
                        : "/book-appointment"
                    }
                    className="inline-flex items-center justify-center rounded-full bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-6 py-2.5 text-sm transition-colors"
                  >
                    {activeTab === "nursing"
                      ? "Apply for Admission"
                      : "Book OPD Appointment"}
                  </Link>
                  <Link
                    href={
                      activeTab === "nursing"
                        ? "/nursing-paramedical"
                        : "/specialties"
                    }
                    className="inline-flex items-center justify-center rounded-full border border-[#DCE6E1] hover:bg-[#EFF4F2] text-[#004D49] font-semibold px-5 py-2.5 text-sm transition-colors"
                  >
                    {activeTab === "nursing"
                      ? "View All 15 Courses"
                      : "Explore Specialties"}
                  </Link>
                </div>
              </div>

              {/* Right Story Visual Panel */}
              <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#E5E3DC] min-h-[260px] sm:min-h-[340px] bg-[#003D3A] flex flex-col justify-between p-5 sm:p-6">
                <Image
                  src="/images/skills-lab.png"
                  alt="Sri Raj Nursing & Paramedical Campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#002D2A]/90 via-[#003D3A]/45 to-[#003D3A]/30"
                />

                <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { k: "24/7", v: "Trauma & ICU" },
                    { k: "14+", v: "Specialties" },
                    { k: "BSCC", v: "Loan Support" },
                    { k: "Hostels", v: "Boys & Girls" },
                    { k: "Own OT", v: "Live Practicals" },
                    { k: "15", v: "Courses" },
                  ].map((item) => (
                    <div
                      key={item.v}
                      className="rounded-lg bg-white/95 px-3 py-2.5 border border-[#DCE6E1]"
                    >
                      <p className="text-xs font-bold text-[#005450]">
                        {item.k}
                      </p>
                      <p className="text-[11px] font-medium text-slate-600">
                        {item.v}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 mt-4 rounded-xl bg-white/95 backdrop-blur-sm p-4 border border-[#DCE6E1]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                    Own Hospital for Practicals
                  </p>
                  <p className="text-sm font-semibold text-[#004D49] mt-1">
                    Students train directly inside Sri Raj Trust Hospital&apos;s
                    live OPD, OT, ICU, and diagnostic labs.
                  </p>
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
