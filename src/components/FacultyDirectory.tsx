"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NURSING_FACULTY, PARAMEDICAL_FACULTY } from "@/data/faculty";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function FacultyDirectory() {
  const [facultyTab, setFacultyTab] = useState<"nursing" | "paramedical">(
    "nursing"
  );

  const list =
    facultyTab === "nursing" ? NURSING_FACULTY : PARAMEDICAL_FACULTY;

  return (
    <ScrollReveal className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-1.5 bg-[#F8F7F4] p-1.5 rounded-xl border border-[#E5E3DC] self-start">
          <button
            type="button"
            onClick={() => setFacultyTab("nursing")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              facultyTab === "nursing"
                ? "bg-[#005450] text-white"
                : "text-slate-700 hover:text-[#005450]"
            }`}
          >
            Nursing Faculty ({NURSING_FACULTY.length})
          </button>
          <button
            type="button"
            onClick={() => setFacultyTab("paramedical")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              facultyTab === "paramedical"
                ? "bg-[#005450] text-white"
                : "text-slate-700 hover:text-[#005450]"
            }`}
          >
            Paramedical Faculty ({PARAMEDICAL_FACULTY.length})
          </button>
        </div>

        <Link
          href="/nursing-paramedical"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005450] hover:text-[#003D3A] self-start lg:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Nursing &amp; Paramedical</span>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E3DC] shadow-xs overflow-hidden">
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
    </ScrollReveal>
  );
}
