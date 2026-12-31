import React from "react";
import Link from "next/link";
import { HOSPITAL_INFO } from "@/data/hospital";

export function TopEmergencyBar() {
  return (
    <div className="hidden md:block bg-[#F5F4F0] text-[#004D49] text-xs border-b border-[#E5E3DC]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-0.5 sm:py-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5 min-w-0">
          <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-md bg-[#DC2626] text-white font-bold text-[11px] tracking-wide shrink-0">
            24/7 Emergency
          </span>
          <a
            href={HOSPITAL_INFO.phones[0].href}
            className="inline-flex items-center min-h-[44px] px-1 font-semibold text-[#004D49] hover:text-[#005450] underline-offset-2 hover:underline whitespace-nowrap"
          >
            {HOSPITAL_INFO.phones[0].display}
          </a>
          <span className="text-slate-400 hidden sm:inline">|</span>
          <a
            href={HOSPITAL_INFO.phones[1].href}
            className="hidden sm:inline-flex items-center min-h-[44px] px-1 font-semibold text-[#004D49] hover:text-[#005450] underline-offset-2 hover:underline whitespace-nowrap"
          >
            {HOSPITAL_INFO.phones[1].display}
          </a>
        </div>

        <div className="hidden md:flex items-center gap-3 lg:gap-4 text-xs min-w-0 shrink-0">
          <span className="text-[#004D49]/80 font-medium whitespace-nowrap md:hidden lg:inline">
            Mithapur, Patna &bull; Hospital Est. 1985 &bull; Institutes Est.
            2013
          </span>
          <span className="text-[#004D49]/80 font-medium whitespace-nowrap hidden md:inline lg:hidden">
            Mithapur, Patna
          </span>
          <Link
            href="/book-appointment"
            className="inline-flex items-center min-h-[44px] px-1 font-bold text-[#005450] hover:underline whitespace-nowrap"
          >
            Book OPD &rsaquo;
          </Link>
        </div>
      </div>
    </div>
  );
}
