"use client";

import React, { useRef, useState } from "react";
import { Building2, ShieldCheck, ShieldPlus } from "lucide-react";

type PartnerCategory = "Insurance" | "TPA" | "Insurance / TPA";

interface InsurancePartner {
  name: string;
  type: PartnerCategory;
}

const INSURANCE_PARTNERS: readonly InsurancePartner[] = [
  { name: "Reliance General Insurance", type: "Insurance" },
  { name: "Aditya Birla Health Insurance", type: "Insurance" },
  { name: "APS Health", type: "Insurance / TPA" },
  { name: "Religare Health Insurance", type: "Insurance" },
  { name: "Vipul MedCorp TPA Pvt. Ltd.", type: "TPA" },
  { name: "SBI General Insurance", type: "Insurance" },
  { name: "Medhealth", type: "TPA" },
  { name: "Health India TPA Services Pvt. Ltd.", type: "TPA" },
  { name: "Dedicated Healthcare Services TPA (DHS)", type: "TPA" },
  { name: "HDFC ERGO General Insurance", type: "Insurance" },
  { name: "Chola MS General Insurance", type: "Insurance" },
  { name: "Medicare Insurance TPA Services (I) Pvt. Ltd.", type: "TPA" },
  { name: "CignaTTK Health Insurance", type: "Insurance" },
  { name: "Medi Assist TPA", type: "TPA" },
  { name: "Grand Healthcare TPA Services (GHS)", type: "TPA" },
  { name: "Paramount Health Services & Insurance TPA", type: "TPA" },
  { name: "Family Health Plan Insurance TPA (FHPL)", type: "TPA" },
  { name: "Vision Insurance", type: "Insurance" },
  { name: "Max Life Insurance", type: "Insurance" },
] as const;

type FilterKey = "all" | "insurance" | "tpa";

const FILTER_OPTIONS: ReadonlyArray<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All Partners" },
  { key: "insurance", label: "Insurance Companies" },
  { key: "tpa", label: "TPAs" },
];

export function InsurancePartnersSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredPartners = INSURANCE_PARTNERS.filter((partner) => {
    if (activeFilter === "insurance") {
      return partner.type === "Insurance" || partner.type === "Insurance / TPA";
    }
    if (activeFilter === "tpa") {
      return partner.type === "TPA" || partner.type === "Insurance / TPA";
    }
    return true;
  });

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % FILTER_OPTIONS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = FILTER_OPTIONS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      setActiveFilter(FILTER_OPTIONS[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      aria-labelledby="empaneled-partners-heading"
      className="rounded-2xl border border-[#E5E3DC] bg-[#F8F7F4] p-5 sm:p-8 space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#005450]">
            Cashless &amp; TPA Network
          </p>
          <h2
            id="empaneled-partners-heading"
            className="text-[clamp(1.375rem,1.1rem+1.2vw,1.875rem)] font-bold text-[#004D49] leading-tight"
          >
            Empaneled Insurance Companies &amp; TPAs
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            Our insurance and TPA partners help make quality healthcare more
            accessible.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-[#DCE6E1] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#004D49] shadow-xs shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#005450] shrink-0" />
          <span>{INSURANCE_PARTNERS.length} Insurance &amp; TPA Partners</span>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div
          role="tablist"
          aria-label="Filter insurance and TPA partners"
          className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full rounded-xl border border-[#E5E3DC] bg-white p-1 shadow-xs"
        >
          {FILTER_OPTIONS.map((option, index) => {
            const isActive = activeFilter === option.key;
            return (
              <button
                key={option.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`partner-tab-${option.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="partner-tabpanel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveFilter(option.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
                  isActive
                    ? "bg-[#005450] text-white shadow-xs"
                    : "text-slate-700 hover:bg-[#EFF4F2]/70 hover:text-[#004D49]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-500">
          Showing {filteredPartners.length} of {INSURANCE_PARTNERS.length}{" "}
          partners
        </p>
      </div>

      {/* Partner Cards Grid */}
      <div
        id="partner-tabpanel"
        role="tabpanel"
        aria-labelledby={`partner-tab-${activeFilter}`}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4"
      >
        {filteredPartners.map((partner) => {
          const Icon =
            partner.type === "Insurance"
              ? ShieldCheck
              : partner.type === "TPA"
                ? Building2
                : ShieldPlus;

          const badgeClasses =
            partner.type === "Insurance"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
              : partner.type === "TPA"
                ? "bg-[#EFF4F2] text-[#005450] border-[#DCE6E1]"
                : "bg-amber-50 text-amber-800 border-amber-200/80";

          return (
            <div
              key={partner.name}
              className="group min-w-0 flex items-center gap-3.5 rounded-2xl border border-[#E5E3DC] bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005450]/35 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#005450] group-hover:text-white group-hover:border-[#005450]">
                <Icon className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="text-sm font-semibold text-[#004D49] leading-snug break-words">
                  {partner.name}
                </p>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeClasses}`}
                >
                  {partner.type}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
