"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock,
  GraduationCap,
  CalendarPlus,
  Award,
  BadgeCheck,
} from "lucide-react";
import { DOCTORS } from "@/data/doctors";

export function DoctorsDirectory() {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = useMemo(() => {
    const unique = Array.from(new Set(DOCTORS.map((d) => d.department)));
    return ["All", ...unique];
  }, []);

  const filteredDoctors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DOCTORS.filter((doc) => {
      const matchesDept =
        selectedDept === "All" || doc.department === selectedDept;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.department.toLowerCase().includes(q) ||
        doc.role.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q) ||
        (doc.registrationNo && doc.registrationNo.toLowerCase().includes(q));
      return matchesDept && matchesQuery;
    });
  }, [search, selectedDept]);

  return (
    <div className="space-y-8">
      {/* Search & Department Filter */}
      <div className="bg-[#F8F7F4] border border-[#E5E3DC] rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="doctor-search"
            name="doctorSearch"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name, specialty, or role..."
            aria-label="Search doctors"
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-sm text-[#004D49] focus:outline-none focus:ring-2 focus:ring-[#005450]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                selectedDept === dept
                  ? "bg-[#005450] text-white"
                  : "bg-white text-slate-700 border border-[#E5E3DC] hover:bg-[#EFF4F2]"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor Cards Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-[#E5E3DC]">
          <p className="text-slate-600 font-medium">
            No doctors matched your search. Try clearing the filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="bg-white rounded-2xl border border-[#E5E3DC] p-6 shadow-xs hover:border-teal-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#005450] to-[#004D49] text-white flex items-center justify-center font-bold text-lg shrink-0">
                    {doc.name
                      .replace("Dr. ", "")
                      .split(" ")
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join("")}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EFF4F2] text-[#005450]">
                      {doc.department}
                    </span>
                    {doc.isDirector && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        <Award className="w-3 h-3" />
                        Director
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#004D49]">
                    {doc.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#005450]">
                    {doc.role}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#005450] shrink-0" />
                    <span>
                      {doc.qualification}
                      {doc.experience ? ` (${doc.experience})` : ""}
                    </span>
                  </p>
                  {doc.registrationNo && (
                    <p className="flex items-center gap-2">
                      <BadgeCheck className="w-4 h-4 text-[#005450] shrink-0" />
                      <span>Reg. No: {doc.registrationNo}</span>
                    </p>
                  )}
                  <p className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#005450] shrink-0 mt-0.5" />
                    <span>{doc.opdTimings || "OPD & On-Call Consultation"}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/book-appointment?specialty=${encodeURIComponent(
                    doc.department
                  )}&doctor=${encodeURIComponent(doc.name)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#005450] hover:bg-[#003D3A] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
