import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  Siren,
  PhoneCall,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";
import { CareHubTabs } from "@/components/CareHubTabs";
import { FlooLandingScroll } from "@/components/ui/floo-landing-scroll";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function HomePage() {
  return (
    <>
      {/* 1. Interactive Scroll-Story Hero with Nursing Students Showcase */}
      <FlooLandingScroll />

      {/* 2. 3-Column Feature Cards (Tablet & Desktop; mobile uses Quick-Access cards above) */}
      <section className="hidden md:block bg-white py-12 sm:py-16">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                eyebrow: "24/7 EMERGENCY",
                title: "Trauma & Critical Care",
                image: "/images/emergency-wing.png",
                href: "/book-appointment",
                cta: "Book emergency or OPD",
              },
              {
                eyebrow: "14+ SPECIALTIES",
                title: "Surgical & Medical Wings",
                image: "/images/departments/GENERAL-SURGERY.webp",
                href: "/specialties",
                cta: "Explore specialties",
              },
              {
                eyebrow: "EST. 2013 • EDUCATION",
                title: "Nursing & Paramedical",
                image: "/images/skills-lab.png",
                href: "/nursing-paramedical",
                cta: "View 15 courses • BSCC & Hostels",
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group min-w-0 space-y-3 sm:space-y-4 block"
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EFF4F2]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1 text-center min-w-0">
                  <h3 className="text-[clamp(1.125rem,1.02rem+0.6vw,1.5rem)] font-medium text-[#004D49] group-hover:text-[#005450]">
                    {card.title}
                  </h3>
                  <p className="inline-flex items-center justify-center min-h-[44px] text-sm font-semibold text-[#005450] underline underline-offset-4 px-2">
                    {card.cta}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Interactive Care Hub ("The care you need, all in one place") */}
      <section className="py-8 sm:py-12 lg:py-14 bg-[#F3F4F1] md:bg-[#F8F7F4] border-y border-[#E5E3DC]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left md:text-center max-w-2xl md:mx-auto mb-5 sm:mb-7 min-w-0">
            <h2 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-medium text-[#1A1C1B] md:text-[#004D49] leading-tight">
              The care you need, all in one place
            </h2>
            <p className="mt-2 text-[#404945] md:text-[#004D49]/80 text-sm sm:text-[clamp(0.9375rem,0.9rem+0.25vw,1.0625rem)] leading-relaxed">
              Explore our training institutes and clinical departments to see how
              Sri Raj Trust supports your career and family.
            </p>
          </div>

          {/* Mobile: Stacked 4 Department & Institute Cards */}
          <div className="md:hidden flex flex-col gap-4">
            <article className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FECD70] text-[#412D00] text-xs font-medium">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>15 Accredited Programs</span>
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[1.375rem] leading-tight font-bold text-[#1A1C1B]">
                  Live Hospital Wards &amp; BSCC Support
                </h3>
                <p className="text-sm text-[#404945] leading-relaxed">
                  Bedside clinical training, separate hostels, and Bihar Student
                  Credit Card support.
                </p>
              </div>
              <Link
                href="/nursing-paramedical"
                className="inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 rounded-full bg-[#FECD70] text-[#412D00] font-bold text-sm"
              >
                Explore All 15 Courses
              </Link>
            </article>

            <article className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFDAD6] text-[#410002] text-xs font-medium">
                  <Siren className="w-3.5 h-3.5 shrink-0" />
                  <span>24 Hours Service</span>
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[1.375rem] leading-tight font-bold text-[#1A1C1B]">
                  Rapid Trauma &amp; Emergency Care
                </h3>
                <p className="text-sm text-[#404945] leading-relaxed">
                  On-call trauma surgeons and critical care nurses ready 24/7
                  near Mithapur Bus Stand.
                </p>
              </div>
              <a
                href={HOSPITAL_INFO.phones[0].href}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-5 py-2.5 rounded-full bg-[#BA1A1A] text-white font-bold text-sm"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Call {HOSPITAL_INFO.phones[0].display}</span>
              </a>
            </article>

            <article className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE4E0] text-[#00241C] text-xs font-medium">
                  <Stethoscope className="w-3.5 h-3.5 shrink-0" />
                  <span>Surgical &amp; Medical Wings</span>
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[1.375rem] leading-tight font-bold text-[#1A1C1B]">
                  14+ Multispecialty Wings
                </h3>
                <p className="text-sm text-[#404945] leading-relaxed">
                  Laparoscopic Surgery, Orthopedics, Gynaecology, Pediatrics
                  &amp; Medicine by 20 specialists.
                </p>
              </div>
              <Link
                href="/specialties"
                className="inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 rounded-full bg-[#00241C] text-white font-bold text-sm"
              >
                Explore Specialties
              </Link>
            </article>

            <article className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FECD70] text-[#412D00] text-xs font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Cashless Scheme</span>
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[1.375rem] leading-tight font-bold text-[#1A1C1B]">
                  Ayushman Bharat (PM-JAY) Desk
                </h3>
                <p className="text-sm text-[#404945] leading-relaxed">
                  Dedicated cashless verification desk for fast surgical and
                  inpatient care.
                </p>
              </div>
              <Link
                href="/health-insurance-policy"
                className="inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 rounded-full bg-[#00241C] text-white font-bold text-sm"
              >
                View Insurance Policy
              </Link>
            </article>
          </div>

          {/* Tablet & Desktop: Interactive CareHub Tabs */}
          <div className="hidden md:block">
            <CareHubTabs />
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Dark Forest Jade Callout Band */}
      <section className="bg-gradient-to-br from-[#1F4E46] to-[#005450] text-white py-12 sm:py-16 lg:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <h2 className="text-[clamp(1.375rem,1.1rem+1.4vw,2.25rem)] font-medium leading-tight">
                Four decades of trusted care in Mithapur, Patna
              </h2>
              <p className="text-sm sm:text-base text-[#CBE6DF] leading-relaxed">
                Led by Director {HOSPITAL_INFO.director.name} under{" "}
                {HOSPITAL_INFO.legalTrustName}.
              </p>
              <div className="pt-1">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] bg-[#FFC776] hover:bg-[#f7b95e] text-[#004D49] font-bold px-7 py-3 rounded-full text-sm transition-colors"
                >
                  Book OPD Appointment
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 min-w-0">
              {[
                { value: "1985", label: "Hospital Founded" },
                { value: "2013", label: "Institutes Founded" },
                { value: "14+", label: "Clinical Units" },
                { value: "24/7", label: "Trauma & Pharmacy" },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="min-w-0 bg-white/10 border border-white/15 rounded-xl p-4 sm:p-5 text-center"
                >
                  <p className="text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#CBE6DF] break-words">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. About & Director Portrait Section */}
      <section className="py-8 sm:py-16 lg:py-20 bg-white">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            <div className="hidden lg:flex lg:col-span-5 justify-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[4/5] rounded-xl overflow-hidden shadow-lg border border-[#E5E3DC] bg-[#EFF4F2]">
                <Image
                  src="/images/director-portrait.jpg"
                  alt="Dr. N.P. Priyedershy, Director of Sri Raj Trust Hospital"
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 300px, 320px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 space-y-5">
              {/* Mobile & Tablet: Full Portrait Left + Leadership Message Right */}
              <div className="grid grid-cols-12 gap-3.5 sm:gap-5 items-start lg:hidden">
                <div className="col-span-5 relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-[#C0C8C4] bg-[#EFF4F2] shadow-xs">
                  <Image
                    src="/images/director-portrait.jpg"
                    alt="Dr. N.P. Priyedershy, Director of Sri Raj Trust Hospital"
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 42vw, 240px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="col-span-7 min-w-0 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#005450]">
                    Leadership
                  </p>
                  <h2 className="text-lg sm:text-[1.375rem] font-medium text-[#004D49] leading-tight">
                    Serving Patna with compassion since 1985
                  </h2>
                  <p className="text-[#004D49]/85 text-xs sm:text-sm leading-relaxed">
                    Founded under the{" "}
                    <strong className="text-[#004D49]">
                      {HOSPITAL_INFO.legalTrustName}
                    </strong>{" "}
                    and guided by Director{" "}
                    <strong className="text-[#004D49]">
                      {HOSPITAL_INFO.director.name}
                    </strong>
                    , our Mithapur campus unites 24/7 multispecialty hospital
                    care with accredited Nursing and Paramedical education.
                  </p>
                </div>
              </div>

              <h2 className="hidden lg:block text-[clamp(1.375rem,1.1rem+1.4vw,2.25rem)] font-medium text-[#004D49] leading-tight">
                Serving Patna with compassion &amp; clinical integrity since
                1985
              </h2>

              <p className="hidden lg:block text-[#004D49]/80 text-[clamp(0.9375rem,0.9rem+0.25vw,1.0625rem)] leading-relaxed">
                Founded under the{" "}
                <strong className="text-[#004D49]">
                  {HOSPITAL_INFO.legalTrustName}
                </strong>{" "}
                and guided by Director{" "}
                <strong className="text-[#004D49]">
                  {HOSPITAL_INFO.director.name}
                </strong>
                , our Mithapur campus unites 24/7 multispecialty hospital care
                with accredited Nursing and Paramedical education.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                <div className="min-w-0 p-4 sm:p-5 rounded-xl bg-[#F3F4F1] sm:bg-[#F8F7F4] border border-transparent sm:border-[#E5E3DC] text-left sm:text-center">
                  <h3 className="font-semibold text-base text-[#004D49]">
                    Clinical Teaching Campus
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#004D49]/75 leading-relaxed">
                    Training future nurses and allied health professionals
                    inside live hospital wards.
                  </p>
                </div>
                <div className="min-w-0 p-4 sm:p-5 rounded-xl bg-[#F3F4F1] sm:bg-[#F8F7F4] border border-transparent sm:border-[#E5E3DC] text-left sm:text-center">
                  <h3 className="font-semibold text-base text-[#004D49]">
                    Charitable &amp; Ethical Care
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#004D49]/75 leading-relaxed">
                    Accessible treatment, cashless insurance desk, and
                    round-the-clock trauma response.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-7 py-3 rounded-full text-sm transition-colors"
                >
                  Read Our Story &amp; Leadership
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Soft Sage Campus Strip */}
      <section className="py-8 sm:py-16 lg:py-20 bg-[#EFF4F2] border-t border-[#DCE6E1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-10">
            <div className="min-w-0">
              <h2 className="text-[clamp(1.25rem,1.1rem+1.3vw,2rem)] font-medium text-[#004D49] leading-tight">
                Inside Sri Raj Trust
                <span className="hidden sm:inline">, Mithapur</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border border-[#005450]/25 bg-white hover:bg-[#F8F7F4] text-xs sm:text-sm font-semibold text-[#004D49] shrink-0 transition-colors"
            >
              View Gallery
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              {
                image: "/images/uploads/SAI_4648-1.webp",
                title: "Mithapur Campus",
                subtitle: "Main Hospital & Academic Block",
              },
              {
                image: "/images/emergency-wing.png",
                title: "24/7 Emergency Wing",
                subtitle: "Trauma & Critical Care Triage",
              },
              {
                image: "/images/uploads/Image_20230102_0003.webp",
                title: "Clinical Skills Lab",
                subtitle: "GNM, ANM & Paramedical Training",
              },
              {
                image: "/images/director-portrait.jpg",
                title: "Surgical Leadership",
                subtitle: "Dr. N.P. Priyedershy & Team",
              },
            ].map((card) => (
              <Link
                key={card.title}
                href="/gallery"
                className="group min-w-0 bg-white rounded-xl border border-[#DCE6E1] overflow-hidden shadow-xs hover:shadow-md transition-all"
              >
                <div className="relative h-28 sm:h-auto sm:aspect-[4/3] w-full bg-[#EFF4F2] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`${
                      card.image.includes("director-portrait")
                        ? "object-cover object-top group-hover:scale-105"
                        : "object-cover group-hover:scale-105"
                    } transition-transform duration-300`}
                  />
                </div>
                <div className="p-3 sm:p-4 text-left sm:text-center min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-[#004D49]">
                    {card.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#004D49]/70 mt-0.5 break-words">
                    {card.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
