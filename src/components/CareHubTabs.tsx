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
import { useLanguage } from "./LanguageContext";

interface CareTab {
  id: string;
  label: string;
  labelHi: string;
  eyebrow: string;
  eyebrowHi: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  highlightsTitle: string;
  highlightsTitleHi: string;
  highlights: readonly string[];
  highlightsHi: readonly string[];
  icon: LucideIcon;
  isEmergency?: boolean;
  primaryCta: {
    label: string;
    labelHi: string;
    href: string;
    isRed?: boolean;
    isTel?: boolean;
  };
  secondaryCta: {
    label: string;
    labelHi: string;
    href: string;
    isExternal?: boolean;
    hasMapIcon?: boolean;
  };
}

const CARE_TABS: CareTab[] = [
  {
    id: "emergency",
    label: "24/7 Emergency & Trauma",
    labelHi: "24/7 इमरजेंसी और ट्रॉमा",
    eyebrow: "24 HOURS SERVICE",
    eyebrowHi: "24 घंटे उपलब्ध सेवा",
    title: "Rapid Trauma & Emergency Stabilization",
    titleHi: "त्वरित ट्रॉमा और इमरजेंसी चिकित्सा सेवा",
    description:
      "On-call trauma surgeons, orthopedic specialists, and critical care nurses ready round the clock near Mithapur Bus Stand.",
    descriptionHi:
      "मीठापुर बस स्टैंड के पास 24 घंटे ऑन-कॉल ट्रॉमा सर्जन, हड्डी रोग विशेषज्ञ और क्रिटिकल केयर नर्सिंग टीम उपलब्ध।",
    highlightsTitle: "Emergency Wing Readiness",
    highlightsTitleHi: "आपातकालीन सेवा विशेषताएं",
    highlights: [
      "Open 24 Hours (365 Days) for Trauma & Emergency",
      "On-call Surgical, Orthopedic & Critical Care Support",
      "Bangali Tola Bus Stand Rd, Mithapur, Patna 800001",
    ],
    highlightsHi: [
      "ट्रॉमा और इमरजेंसी के लिए 24 घंटे (365 दिन) खुला",
      "ऑन-कॉल सर्जिकल, ऑर्थोपेडिक और क्रिटिकल केयर सहायता",
      "मीठापुर बस स्टैंड रोड, पटना 800001",
    ],
    icon: Siren,
    isEmergency: true,
    primaryCta: {
      label: `Call ${HOSPITAL_INFO.phones[0].display}`,
      labelHi: `कॉल करें ${HOSPITAL_INFO.phones[0].display}`,
      href: HOSPITAL_INFO.phones[0].href,
      isRed: true,
      isTel: true,
    },
    secondaryCta: {
      label: "Campus Directions",
      labelHi: "अस्पताल का रास्ता",
      href: HOSPITAL_INFO.address.mapDirectionsUrl,
      isExternal: true,
      hasMapIcon: true,
    },
  },
  {
    id: "surgical",
    label: "Surgical & Specialties",
    labelHi: "सर्जरी और विशेषज्ञ विभाग",
    eyebrow: "14+ CLINICAL DEPARTMENTS",
    eyebrowHi: "14+ चिकित्सा विभाग",
    title: "General, Laparoscopic & Multispecialty Care",
    titleHi: "जनरल, लैप्रोस्कोपिक सर्जरी और मल्टीस्पेशलिटी केयर",
    description:
      "Minimally invasive keyhole surgeries, orthopedics, obstetrics, neurology, ophthalmology, and urology under experienced consultants.",
    descriptionHi:
      "अनुभवी डॉक्टरों की देखरेख में दूरबीन विधि से सर्जरी, हड्डी रोग, स्त्री व प्रसूति, न्यूरोलॉजी, नेत्र और यूरोलॉजी उपचार।",
    highlightsTitle: "Key Clinical Wings",
    highlightsTitleHi: "प्रमुख चिकित्सा विभाग",
    highlights: [
      "General & Laparoscopic Surgery + Orthopedics",
      "Obstetrics & Gynaecology, Ophthalmology & Dental",
      "Neurology, Urology & Multispecialty OPD Care",
    ],
    highlightsHi: [
      "जनरल व लैप्रोस्कोपिक सर्जरी और हड्डी रोग",
      "स्त्री व प्रसूति, नेत्र रोग और दंत चिकित्सा",
      "न्यूरोलॉजी, यूरोलॉजी और मल्टीस्पेशलिटी OPD",
    ],
    icon: Stethoscope,
    primaryCta: {
      label: "Explore All 14 Specialties",
      labelHi: "सभी 14 विभाग देखें",
      href: "/specialties",
    },
    secondaryCta: {
      label: "Meet Our Doctors",
      labelHi: "हमारे डॉक्टरों से मिलें",
      href: "/doctors",
    },
  },
  {
    id: "diagnostics",
    label: "Lab, Vaccines & Pharmacy",
    labelHi: "लैब, टीकाकरण और फार्मेसी",
    eyebrow: "IN-HOUSE DIAGNOSTICS",
    eyebrowHi: "इन-हाउस जांच सुविधा",
    title: "24-Hour Pharmacy & Precision Pathology Lab",
    titleHi: "24 घंटे फार्मेसी और सटीक पैथोलॉजी लैब",
    description:
      "Fast diagnostic blood work, immunization services for children and adults, and a 24-hour hospital pharmacy with genuine medicines.",
    descriptionHi:
      "तेज रक्त एवं पैथोलॉजी जांच, बच्चों व बड़ों का टीकाकरण, और 24 घंटे विश्वसनीय दवाइयों की फार्मेसी।",
    highlightsTitle: "Diagnostic & Pharmacy Support",
    highlightsTitleHi: "जांच और फार्मेसी सेवाएं",
    highlights: [
      "24-Hour In-House Hospital Pharmacy",
      "In-House Pathology & Diagnostic Blood Work",
      "Child & Adult Immunization Services",
    ],
    highlightsHi: [
      "24 घंटे इन-हाउस अस्पताल फार्मेसी",
      "सटीक पैथोलॉजी और रक्त जांच सुविधा",
      "बच्चों व बड़ों के लिए टीकाकरण सेवा",
    ],
    icon: FlaskConical,
    primaryCta: {
      label: "Book OPD Consultation",
      labelHi: "OPD अपॉइंटमेंट बुक करें",
      href: "/book-appointment",
    },
    secondaryCta: {
      label: "Insurance Helpdesk",
      labelHi: "बीमा सहायता डेस्क",
      href: "/health-insurance-policy",
    },
  },
  {
    id: "ayushman",
    label: "Ayushman Bharat (PM-JAY)",
    labelHi: "आयुष्मान भारत (PM-JAY)",
    eyebrow: "AYUSHMAN BHARAT YOJANA • FREE SURGERY",
    eyebrowHi: "आयुष्मान भारत योजना • मुफ्त ऑपरेशन",
    title: "Free Surgeries for Ayushman Cardholders",
    titleHi: "आयुष्मान कार्डधारकों के लिए मुफ्त ऑपरेशन",
    description:
      "Under Ayushman Bharat Yojana (PM-JAY), all cardholders receive free surgery for Hydrocele, Hernia, Gallbladder Stones, Appendix, and Orthopedic (Bone) surgeries.",
    descriptionHi:
      "आयुष्मान भारत योजना के तहत सभी कार्ड धारी का हाईड्रोसील, हर्निया, गॉलब्लैडर में पथरी, एपेंडिक्स आदि का ऑपरेशन एवं हड्डी का ऑपरेशन मुफ्त में होता है।",
    highlightsTitle: "Covered Procedures",
    highlightsTitleHi: "शामिल मुफ्त ऑपरेशन",
    highlights: [
      "Hydrocele & Hernia Surgery",
      "Gallbladder Stone & Appendix Surgery",
      "Orthopedic & Bone Surgeries",
    ],
    highlightsHi: [
      "हाईड्रोसील और हर्निया का ऑपरेशन",
      "गॉलब्लैडर पथरी और एपेंडिक्स का ऑपरेशन",
      "हड्डी (ऑर्थोपेडिक) का ऑपरेशन",
    ],
    icon: ShieldCheck,
    primaryCta: {
      label: "Book Ayushman / OPD Desk",
      labelHi: "आयुष्मान / OPD परामर्श बुक करें",
      href: "/book-appointment",
    },
    secondaryCta: {
      label: "Insurance & TPAs",
      labelHi: "बीमा और TPA सूची",
      href: "/health-insurance-policy",
    },
  },
  {
    id: "education",
    label: "Nursing & Paramedical",
    labelHi: "नर्सिंग और पैरामेडिकल",
    eyebrow: "EST. 2013 • ADMISSION OPEN",
    eyebrowHi: "स्थापित 2013 • प्रवेश प्रारंभ",
    title: "Accredited Nursing & Paramedical Training",
    titleHi: "मान्यता प्राप्त नर्सिंग और पैरामेडिकल प्रशिक्षण",
    description:
      "Sri Raj Nursing Training Institute and Sri Raj Paramedical Institute combine classroom instruction with daily clinical rotations inside our hospital.",
    descriptionHi:
      "श्री राज नर्सिंग ट्रेनिंग और पैरामेडिकल इंस्टीट्यूट में थ्योरी के साथ-साथ अस्पताल में रोजाना प्रैक्टिकल प्रशिक्षण।",
    highlightsTitle: "Campus & Student Support",
    highlightsTitleHi: "संस्थान की प्रमुख सुविधाएं",
    highlights: [
      "GNM, ANM, B.Sc. Nursing, BOTT (4 Yrs) & 11+ Programs",
      "Practical Training in Own 24/7 Multispecialty Hospital",
      "Separate Boys & Girls Hostels + BSCC Loan Facility",
    ],
    highlightsHi: [
      "GNM, ANM, B.Sc. Nursing, BOTT (4 वर्ष) सहित 15 कोर्स",
      "अपने 24/7 मल्टीस्पेशलिटी अस्पताल में प्रैक्टिकल प्रशिक्षण",
      "लड़कों व लड़कियों के लिए अलग हॉस्टल और BSCC सुविधा",
    ],
    icon: GraduationCap,
    primaryCta: {
      label: "Explore 15 Courses",
      labelHi: "सभी 15 कोर्स देखें",
      href: "/nursing-paramedical",
    },
    secondaryCta: {
      label: "Campus Gallery",
      labelHi: "कैंपस गैलरी",
      href: "/gallery",
    },
  },
];

export function CareHubTabs() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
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
          aria-label={
            isHi ? "अस्पताल एवं संस्थान सेवाएं" : "Care and Institute Services"
          }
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
                {isHi ? tab.labelHi : tab.label}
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
                {isHi ? activeTab.eyebrowHi : activeTab.eyebrow}
              </p>
            </div>

            <h3 className="text-[clamp(1.25rem,1.05rem+1.1vw,1.875rem)] font-medium text-[#004D49] leading-tight">
              {isHi ? activeTab.titleHi : activeTab.title}
            </h3>

            <p className="text-sm sm:text-base text-[#004D49]/80 leading-relaxed">
              {isHi ? activeTab.descriptionHi : activeTab.description}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              {activeTab.primaryCta.isTel ? (
                <a
                  href={activeTab.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold bg-[#DC2626] hover:bg-red-700 text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>
                    {isHi
                      ? activeTab.primaryCta.labelHi
                      : activeTab.primaryCta.label}
                  </span>
                </a>
              ) : (
                <Link
                  href={activeTab.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold bg-[#005450] hover:bg-[#003D3A] text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450]"
                >
                  <span>
                    {isHi
                      ? activeTab.primaryCta.labelHi
                      : activeTab.primaryCta.label}
                  </span>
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
                  <span>
                    {isHi
                      ? activeTab.secondaryCta.labelHi
                      : activeTab.secondaryCta.label}
                  </span>
                </a>
              ) : (
                <Link
                  href={activeTab.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-sm font-semibold border border-[#005450]/25 bg-white hover:bg-[#EFF4F2]/70 text-[#004D49] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450]"
                >
                  <span>
                    {isHi
                      ? activeTab.secondaryCta.labelHi
                      : activeTab.secondaryCta.label}
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Column: Compact Verified Feature List */}
          <div className="lg:col-span-5 min-w-0 rounded-2xl border border-[#DCE6E1] bg-[#F8F7F4]/90 p-4 sm:p-5 space-y-3 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#005450]">
              {isHi ? activeTab.highlightsTitleHi : activeTab.highlightsTitle}
            </p>
            <ul className="space-y-2.5">
              {(isHi ? activeTab.highlightsHi : activeTab.highlights).map(
                (item) => (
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
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
