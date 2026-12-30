"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NURSING_FACULTY, PARAMEDICAL_FACULTY } from "@/data/faculty";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function FacultyDirectory() {
  const [facultyTab, setFacultyTab] = useState<"nursing" | "paramedical">(
    "nursing"
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const facultyTabs = ["nursing", "paramedical"] as const;

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % facultyTabs.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + facultyTabs.length) % facultyTabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = facultyTabs.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      setFacultyTab(facultyTabs[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const list =
    facultyTab === "nursing" ? NURSING_FACULTY : PARAMEDICAL_FACULTY;

  return (
    <ScrollReveal className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Faculty Departments"
          className="flex flex-wrap gap-1.5 bg-[#F8F7F4] p-1.5 rounded-xl border border-[#E5E3DC] w-full sm:w-auto self-start"
        >
          <button
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            id="faculty-tab-nursing"
            type="button"
            role="tab"
            aria-selected={facultyTab === "nursing"}
            aria-controls="faculty-tabpanel"
            tabIndex={facultyTab === "nursing" ? 0 : -1}
            onClick={() => setFacultyTab("nursing")}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={`min-h-[44px] flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
              facultyTab === "nursing"
                ? "bg-[#005450] text-white shadow-xs"
                : "text-slate-700 hover:text-[#005450]"
            }`}
          >
            Nursing Faculty ({NURSING_FACULTY.length})
          </button>
          <button
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            id="faculty-tab-paramedical"
            type="button"
            role="tab"
            aria-selected={facultyTab === "paramedical"}
            aria-controls="faculty-tabpanel"
            tabIndex={facultyTab === "paramedical" ? 0 : -1}
            onClick={() => setFacultyTab("paramedical")}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={`min-h-[44px] flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
              facultyTab === "paramedical"
                ? "bg-[#005450] text-white shadow-xs"
                : "text-slate-700 hover:text-[#005450]"
            }`}
          >
            Paramedical Faculty ({PARAMEDICAL_FACULTY.length})
          </button>
        </div>

        <Link
          href="/nursing-paramedical"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 -ml-3 sm:ml-0 rounded-lg text-sm font-semibold text-[#005450] hover:text-[#003D3A] hover:bg-[#EFF4F2]/70 transition-colors self-start lg:self-auto"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back to Nursing &amp; Paramedical</span>
        </Link>
      </div>

      <div
        id="faculty-tabpanel"
        role="tabpanel"
        aria-labelledby={`faculty-tab-${facultyTab}`}
      >
        {/* Mobile Stacked Card Layout (<640px) — zero horizontal scrolling */}
        <div className="sm:hidden space-y-3">
          {list.map((member) => (
            <article
              key={`${facultyTab}-mobile-${member.sno}`}
              className="bg-white rounded-xl border border-[#E5E3DC] p-4 shadow-2xs space-y-2 min-w-0"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base font-bold text-[#004D49] leading-snug break-words min-w-0">
                  {member.name}
                </h2>
                <span className="shrink-0 inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[#EFF4F2] border border-[#DCE6E1] text-[11px] font-bold text-[#005450] tabular-nums">
                  #{member.sno}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#005450] break-words">
                {member.designation}
              </p>
              <p className="text-xs text-slate-600 pt-1 border-t border-slate-100">
                <span className="font-semibold text-slate-700">Experience: </span>
                {member.experience}
              </p>
            </article>
          ))}
        </div>

        {/* Desktop / Tablet Table Layout (>=640px) */}
        <div className="hidden sm:block bg-white rounded-xl border border-[#E5E3DC] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EFF4F2] border-b border-[#DCE6E1] text-[#004D49] text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-16">S.No</th>
                  <th className="py-3.5 px-4">Faculty Name</th>
                  <th className="py-3.5 px-4">Designation</th>
                  <th className="py-3.5 px-4">Experience</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DC]/70 text-xs sm:text-sm">
                {list.map((member) => (
                  <tr
                    key={`${facultyTab}-${member.sno}`}
                    className="hover:bg-[#F8F7F4]/80 transition-colors"
                  >
                    <td className="py-3 px-4 font-semibold text-[#005450] tabular-nums">
                      {member.sno}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#004D49]">
                      {member.name}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {member.designation}
                    </td>
                    <td className="py-3 px-4 text-slate-600 font-medium">
                      {member.experience}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
