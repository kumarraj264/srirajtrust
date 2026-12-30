import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, GraduationCap, ArrowRight, Award } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function DoctorsDirectory() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {DOCTORS.map((doc, idx) => {
        const initials = doc.name
          .replace("Dr. ", "")
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((p) => p[0])
          .join("")
          .toUpperCase();

        return (
          <ScrollReveal
            key={doc.id}
            delay={Math.min((idx % 3) * 0.06, 0.18)}
            className="flex min-w-0"
          >
            <article className="group w-full min-w-0 bg-white rounded-xl border border-[#E5E3DC] p-4 sm:p-5 shadow-xs hover:-translate-y-1 hover:shadow-md hover:border-[#005450]/40 transition-all duration-200 flex flex-col justify-between gap-3">
              <div className="space-y-3 min-w-0">
                {/* Top Row: Circular Avatar + Name/Designation */}
                <div className="flex items-start gap-3 min-w-0">
                  {doc.isDirector ? (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#DCE6E1] bg-[#EFF4F2] shrink-0">
                      <Image
                        src="/images/director-portrait.jpg"
                        alt={doc.name}
                        fill
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] flex items-center justify-center font-bold text-xs tracking-wide shrink-0">
                      {initials}
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <h2 className="text-base font-bold text-[#004D49] leading-snug break-words">
                      {doc.name}
                    </h2>
                    <p className="text-xs font-semibold text-[#005450] leading-snug break-words">
                      {doc.role}
                    </p>
                  </div>
                </div>

                {/* Compact Badges */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EFF4F2] text-[#005450] border border-[#DCE6E1]/70 break-words">
                    {doc.department}
                  </span>
                  {doc.isDirector && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      <Award className="w-3 h-3 shrink-0" />
                      Director
                    </span>
                  )}
                </div>

                {/* Left-Aligned Details */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600 text-left min-w-0">
                  <p className="flex items-start gap-2 min-w-0">
                    <GraduationCap className="w-3.5 h-3.5 text-[#005450] shrink-0 mt-0.5" />
                    <span className="min-w-0 break-words">
                      {doc.qualification}
                      {doc.experience ? ` (${doc.experience})` : ""}
                    </span>
                  </p>
                  <p className="flex items-start gap-2 min-w-0">
                    <Clock className="w-3.5 h-3.5 text-[#005450] shrink-0 mt-0.5" />
                    <span className="min-w-0 break-words">
                      {doc.opdTimings || "OPD & On-Call Consultation"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Action Area */}
              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-end">
                <Link
                  href={`/book-appointment?specialty=${encodeURIComponent(
                    doc.department
                  )}&doctor=${encodeURIComponent(doc.name)}`}
                  className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
                >
                  <span>Book OPD</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
