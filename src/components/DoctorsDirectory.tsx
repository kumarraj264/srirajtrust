import React from "react";
import Link from "next/link";
import { Clock, GraduationCap, ArrowRight, Award } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function DoctorsDirectory() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {DOCTORS.map((doc, idx) => (
        <ScrollReveal
          key={doc.id}
          delay={Math.min((idx % 3) * 0.08, 0.24)}
          className="flex"
        >
          <article
            className="w-full bg-white rounded-xl border border-[#E5E3DC] p-5 sm:p-6 shadow-xs hover:border-[#005450]/40 hover:shadow-md transition-all flex flex-col justify-between text-center"
          >
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#005450] to-[#004D49] text-white flex items-center justify-center font-bold text-base shrink-0">
                {doc.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join("")}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#EFF4F2] text-[#005450]">
                  {doc.department}
                </span>
                {doc.isDirector && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                    <Award className="w-3 h-3" />
                    Director
                  </span>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#004D49]">
                {doc.name}
              </h2>
              <p className="text-sm font-semibold text-[#005450]">{doc.role}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
              <p className="flex items-center justify-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#005450] shrink-0" />
                <span>
                  {doc.qualification}
                  {doc.experience ? ` (${doc.experience})` : ""}
                </span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-[#005450] shrink-0" />
                <span>{doc.opdTimings || "OPD & On-Call Consultation"}</span>
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-3">
            <Link
              href={`/book-appointment?specialty=${encodeURIComponent(
                doc.department
              )}&doctor=${encodeURIComponent(doc.name)}`}
              className="inline-flex items-center gap-1.5 border border-[#005450]/30 text-[#005450] hover:bg-[#EFF4F2] hover:border-[#005450] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Book OPD</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}