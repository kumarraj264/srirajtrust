import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HOSPITAL_INFO } from "@/data/hospital";
import { CareHubTabs } from "@/components/CareHubTabs";
import { HomeHeroText } from "@/components/HomeHeroText";

export default function HomePage() {
  return (
    <>
      {/* 1. One Medical Asymmetric Editorial Hero */}
      <section className="bg-[#F8F7F4] py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <HomeHeroText />

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-[420px] rounded-xl overflow-hidden shadow-md border border-[#E5E3DC] bg-[#EFF4F2]">
                <Image
                  src="/images/campus-main.png"
                  alt="Sri Raj Trust Hospital Main Campus in Mithapur, Patna"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Column Feature Cards (One Medical Overlapping Strip) */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                image: "/images/uploads/Image_20230102_0028.webp",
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
                className="group space-y-4 block"
              >
                <div className="relative h-56 rounded-xl overflow-hidden bg-[#EFF4F2]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-medium text-[#004D49] group-hover:text-[#005450]">
                    {card.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#005450] underline underline-offset-4">
                    {card.cta}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Care Hub ("The care you need, all in one place") */}
      <section className="py-16 sm:py-20 bg-[#F8F7F4] border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-medium text-[#004D49]">
              The care you need, all in one place
            </h2>
            <p className="mt-3 text-[#004D49]/80 text-sm sm:text-base">
              Choose a clinical department or training institute to see how Sri
              Raj Trust supports your family and career.
            </p>
          </div>

          <CareHubTabs />
        </div>
      </section>

      {/* 4. Dark Forest Jade Callout Band (One Medical Membership Pattern) */}
      <section className="bg-gradient-to-br from-[#1F4E46] to-[#005450] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-medium leading-tight">
                Four decades of trusted care in Mithapur, Patna
              </h2>
              <p className="text-sm text-[#CBE6DF] leading-relaxed">
                Led by Director {HOSPITAL_INFO.director.name} under{" "}
                {HOSPITAL_INFO.legalTrustName}.
              </p>
              <div className="pt-1">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center bg-[#FFC776] hover:bg-[#f7b95e] text-[#004D49] font-bold px-7 py-3.5 rounded-full text-sm transition-colors"
                >
                  Book OPD Appointment
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { value: "1985", label: "Hospital Founded" },
                { value: "2013", label: "Institutes Founded" },
                { value: "14+", label: "Clinical Units" },
                { value: "24/7", label: "Trauma & Pharmacy" },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="bg-white/10 border border-white/15 rounded-xl p-5"
                >
                  <p className="text-3xl font-semibold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#CBE6DF]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. About & Director Portrait Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] aspect-[4/5] rounded-xl overflow-hidden shadow-lg border border-[#E5E3DC] bg-[#EFF4F2]">
                <Image
                  src="/images/director-portrait.jpg"
                  alt="Dr. N.P. Priyedershy, Director of Sri Raj Trust Hospital"
                  fill
                  loading="eager"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-medium text-[#004D49]">
                Serving Patna with compassion &amp; clinical integrity since
                1985
              </h2>

              <p className="text-[#004D49]/80 text-sm sm:text-base leading-relaxed">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-5 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC]">
                  <h3 className="font-semibold text-base text-[#004D49]">
                    Charitable &amp; Ethical Care
                  </h3>
                  <p className="mt-1 text-xs text-[#004D49]/75 leading-relaxed">
                    Accessible treatment, cashless insurance desk, and
                    round-the-clock trauma response.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F8F7F4] border border-[#E5E3DC]">
                  <h3 className="font-semibold text-base text-[#004D49]">
                    Clinical Teaching Campus
                  </h3>
                  <p className="mt-1 text-xs text-[#004D49]/75 leading-relaxed">
                    Training future nurses and allied health professionals
                    inside live hospital wards.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-colors"
                >
                  Read Our Story &amp; Leadership
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Soft Sage Campus Strip */}
      <section className="py-16 sm:py-20 bg-[#EFF4F2] border-t border-[#DCE6E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-medium text-[#004D49]">
                Inside Sri Raj Trust, Mithapur
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#005450]/25 bg-white hover:bg-[#F8F7F4] text-xs sm:text-sm font-semibold text-[#004D49] shrink-0"
            >
              View Full Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                className="group bg-white rounded-xl border border-[#DCE6E1] overflow-hidden shadow-xs hover:shadow-md transition-all"
              >
                <div className="relative h-44 bg-[#EFF4F2] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    loading="eager"
                    className={`object-cover ${
                      card.image.includes("director-portrait")
                        ? "object-top"
                        : ""
                    } group-hover:scale-105 transition-transform duration-300`}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-base text-[#004D49]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#004D49]/70 mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
