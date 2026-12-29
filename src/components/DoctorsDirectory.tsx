import React from "react";
import Link from "next/link";
import { Clock, GraduationCap, CalendarPlus, Award } from "lucide-react";
import { DOCTORS } from "@/data/doctors";

export function DoctorsDirectory() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {DOCTORS.map((doc) => (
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
              <h2 className="text-xl font-bold text-[#004D49]">{doc.name}</h2>
              <p className="text-sm font-semibold text-[#005450]">{doc.role}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#005450] shrink-0" />
                <span>
                  {doc.qualification}
                  {doc.experience ? ` (${doc.experience})` : ""}
                </span>
              </p>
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
  );
}
