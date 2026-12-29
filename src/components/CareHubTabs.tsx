"use client";

import React, { useState } from "react";
import Link from "next/link";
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
  primaryCta: {
    label: string;
    labelHi: string;
    href: string;
    isRed?: boolean;
    isTel?: boolean;
  };
  secondaryCta: { label: string; labelHi: string; href: string };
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
      href: "/contact-us",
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
    primaryCta: {
      label: "Explore 14 Courses",
      labelHi: "सभी 14 कोर्स देखें",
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
  const activeTab = CARE_TABS.find((t) => t.id === activeId) || CARE_TABS[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-2.5">
        {CARE_TABS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? "bg-[#005450] text-white shadow-sm"
                  : "bg-white text-[#004D49] border border-[#E5E3DC] hover:border-[#005450]"
              }`}
            >
              {isHi ? tab.labelHi : tab.label}
            </button>
          );
        })}
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E5E3DC] shadow-xs p-8 sm:p-10 text-center space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-[#005450]">
          {isHi ? activeTab.eyebrowHi : activeTab.eyebrow}
        </p>
        <h3 className="text-2xl sm:text-3xl font-medium text-[#004D49]">
          {isHi ? activeTab.titleHi : activeTab.title}
        </h3>
        <p className="text-sm sm:text-base text-[#004D49]/80 leading-relaxed max-w-2xl mx-auto">
          {isHi ? activeTab.descriptionHi : activeTab.description}
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          {activeTab.primaryCta.isTel ? (
            <a
              href={activeTab.primaryCta.href}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold bg-[#DC2626] hover:bg-red-700 text-white transition-colors"
            >
              {isHi ? activeTab.primaryCta.labelHi : activeTab.primaryCta.label}
            </a>
          ) : (
            <Link
              href={activeTab.primaryCta.href}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold bg-[#005450] hover:bg-[#003D3A] text-white transition-colors"
            >
              {isHi ? activeTab.primaryCta.labelHi : activeTab.primaryCta.label}
            </Link>
          )}

          <Link
            href={activeTab.secondaryCta.href}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold border border-[#005450]/25 text-[#004D49] hover:bg-[#F8F7F4] transition-colors"
          >
            {isHi
              ? activeTab.secondaryCta.labelHi
              : activeTab.secondaryCta.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
