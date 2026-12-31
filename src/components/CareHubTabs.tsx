"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  MapPin,
  Stethoscope,
  FlaskConical,
  ShieldCheck,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Siren,
  type LucideIcon,
} from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";

interface CareTab {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlightsTitle: string;
  highlights: readonly string[];
  icon: LucideIcon;
  isEmergency?: boolean;
  primaryCta: {
    label: string;
    href: string;
    isTel?: boolean;
  };
  secondaryCta: {
    label: string;
    href: string;
    isExternal?: boolean;
    hasMapIcon?: boolean;
  };
}

const CARE_TABS: CareTab[] = [
  {
    id: "emergency",
    label: "24/7 Emergency & Trauma",
    eyebrow: "24 HOURS SERVICE",
    title: "Rapid Trauma & Emergency Stabilization",
    description:
      "On-call trauma surgeons, orthopedic specialists, and critical care nurses ready round the clock near Mithapur Bus Stand.",
    highlightsTitle: "Emergency Wing Readiness",
    highlights: [
      "Open 24 Hours (365 Days) for Trauma & Emergency",
      "On-call Surgical, Orthopedic & Critical Care Support",
      "Bangali Tola Bus Stand Rd, Mithapur, Patna 800001",
    ],
    icon: Siren,
    isEmergency: true,
    primaryCta: {
      label: `Call ${HOSPITAL_INFO.phones[0].display}`,
      href: HOSPITAL_INFO.phones[0].href,
      isTel: true,
    },
    secondaryCta: {
      label: "Campus Directions",
      href: HOSPITAL_INFO.address.mapDirectionsUrl,
      isExternal: true,
      hasMapIcon: true,
    },
  },
  {
    id: "surgical",
    label: "Surgical & Specialties",
    eyebrow: "14+ CLINICAL DEPARTMENTS",
    title: "General, Laparoscopic & Multispecialty Care",
    description:
      "Minimally invasive keyhole surgeries, orthopedics, obstetrics, neurology, ophthalmology, and urology under experienced consultants.",
    highlightsTitle: "Key Clinical Wings",
    highlights: [
      "General & Laparoscopic Surgery + Orthopedics",
      "Obstetrics & Gynaecology, Ophthalmology & Dental",
      "Neurology, Urology & Multispecialty OPD Care",
    ],
    icon: Stethoscope,
    primaryCta: {
      label: "Explore All 14 Specialties",
      href: "/specialties",
    },
    secondaryCta: {
      label: "Meet Our Doctors",
      href: "/doctors",
    },
  },
  {
    id: "diagnostics",
    label: "Lab, Vaccines & Pharmacy",
    eyebrow: "IN-HOUSE DIAGNOSTICS",
    title: "24-Hour Pharmacy & Precision Pathology Lab",
    description:
      "Fast diagnostic blood work, immunization services for children and adults, and a 24-hour hospital pharmacy with genuine medicines.",
    highlightsTitle: "Diagnostic & Pharmacy Support",
    highlights: [
      "24-Hour In-House Hospital Pharmacy",
      "In-House Pathology & Diagnostic Blood Work",
      "Child & Adult Immunization Services",
    ],
    icon: FlaskConical,
    primaryCta: {
      label: "Book OPD Consultation",
      href: "/book-appointment",
    },
    secondaryCta: {
      label: "Insurance Helpdesk",
      href: "/health-insurance-policy",
    },
  },
  {
    id: "ayushman",
    label: "Ayushman Bharat (PM-JAY)",
    eyebrow: "AYUSHMAN BHARAT YOJANA • FREE SURGERY",
    title: "Free Surgeries for Ayushman Cardholders",
    description:
      "Under Ayushman Bharat Yojana (PM-JAY), all cardholders receive free surgery for Hydrocele, Hernia, Gallbladder Stones, Appendix, and Orthopedic (Bone) surgeries.",
    highlightsTitle: "Covered Procedures",
    highlights: [
      "Hydrocele & Hernia Surgery",
      "Gallbladder Stone & Appendix Surgery",
      "Orthopedic & Bone Surgeries",
    ],
    icon: ShieldCheck,
    primaryCta: {
      label: "Book Ayushman / OPD Desk",
      href: "/book-appointment",
    },
    secondaryCta: {
      label: "Insurance & TPAs",
      href: "/health-insurance-policy",
    },
  },
  {
    id: "education",
    label: "Nursing & Paramedical",
    eyebrow: "EST. 2013 • ADMISSION OPEN",
    title: "Accredited Nursing & Paramedical Training",
    description:
      "Sri Raj Nursing Training Institute and Sri Raj Paramedical Institute combine classroom instruction with daily clinical rotations inside our hospital.",
    highlightsTitle: "Campus & Student Support",
    highlights: [
      "GNM, ANM, B.Sc. Nursing, BOTT (4 Yrs) & 11+ Programs",
      "Practical Training in Own 24/7 Multispecialty Hospital",
      "Separate Boys & Girls Hostels + BSCC Loan Facility",
    ],
    icon: GraduationCap,
    primaryCta: {
      label: "Explore 15 Courses",
      href: "/nursing-paramedical",
    },
    secondaryCta: {
      label: "Campus Gallery",
      href: "/gallery",
    },
  },
];

export function CareHubTabs() {
  const [activeId, setActiveId] = useState("emergency");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab = CARE_TABS.find((t) => t.id === activeId) || CARE_TABS[0];
  const ActiveIcon = activeTab.icon;

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % CARE_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + CARE_TABS.length) % CARE_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = CARE_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      setActiveId(CARE_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* Category Navigation */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Care and Institute Services"
          className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0 sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          {CARE_TABS.map((tab, index) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`carehub-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`carehub-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450] ${
                  isActive
                    ? "bg-[#005450] text-white shadow-xs"
                    : "bg-white text-[#004D49] border border-[#DCE6E1] hover:border-[#005450]/45 hover:bg-[#EFF4F2]/60"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Service Panel */}
      <div
        id={`carehub-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`carehub-tab-${activeTab.id}`}
        className="max-w-5xl mx-auto min-w-0 rounded-[18px] border border-[#DCE6E1] bg-gradient-to-br from-white via-white to-[#EFF4F2]/80 shadow-sm p-5 sm:p-7 lg:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Service Information & Actions */}
          <div className="lg:col-span-7 min-w-0 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  activeTab.isEmergency
                    ? "bg-red-50 border-red-200/80 text-[#DC2626]"
                    : "bg-[#EFF4F2] border-[#DCE6E1] text-[#005450]"
                }`}
              >
                <ActiveIcon className="w-5 h-5" />
              </div>
              <p
                className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                  activeTab.isEmergency ? "text-[#DC2626]" : "text-[#005450]"
                }`}
              >
                {activeTab.eyebrow}
              </p>
            </div>

            <h3 className="text-[clamp(1.25rem,1.05rem+1.1vw,1.875rem)] font-medium text-[#004D49] leading-tight">
              {activeTab.title}
            </h3>

            <p className="text-sm sm:text-base text-[#004D49]/80 leading-relaxed">
              {activeTab.description}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              {activeTab.primaryCta.isTel ? (
                <a
                  href={activeTab.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold bg-[#DC2626] hover:bg-red-700 text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>{activeTab.primaryCta.label}</span>
                </a>
              ) : (
                <Link
                  href={activeTab.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold bg-[#005450] hover:bg-[#003D3A] text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450]"
                >
                  <span>{activeTab.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}

              {activeTab.secondaryCta.isExternal ? (
                <a
                  href={activeTab.secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold border border-[#005450]/25 bg-white hover:bg-[#EFF4F2]/70 text-[#004D49] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450]"
                >
                  {activeTab.secondaryCta.hasMapIcon && (
                    <MapPin className="w-4 h-4 text-[#005450] shrink-0" />
                  )}
                  <span>{activeTab.secondaryCta.label}</span>
                </a>
              ) : (
                <Link
                  href={activeTab.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold border border-[#005450]/25 bg-white hover:bg-[#EFF4F2]/70 text-[#004D49] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450]"
                >
                  <span>{activeTab.secondaryCta.label}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Column: Compact Verified Feature List */}
          <div className="lg:col-span-5 min-w-0 rounded-2xl border border-[#DCE6E1] bg-[#F8F7F4]/90 p-4 sm:p-5 space-y-3 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#005450]">
              {activeTab.highlightsTitle}
            </p>
            <ul className="space-y-2.5">
              {activeTab.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#004D49] leading-snug"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      activeTab.isEmergency
                        ? "text-[#DC2626]"
                        : "text-[#005450]"
                    }`}
                  />
                  <span className="break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
