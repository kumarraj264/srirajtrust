import React from "react";
import Link from "next/link";
import { HOSPITAL_INFO } from "@/data/hospital";

export function TopEmergencyBar() {
  return (
    <div className="bg-[#F5F4F0] text-[#004D49] text-xs border-b border-[#E5E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#DC2626] text-white font-bold text-[11px] tracking-wide">
            24/7 Emergency
          </span>
          <a
            href={HOSPITAL_INFO.phones[0].href}
            className="font-semibold text-[#004D49] hover:text-[#005450] underline-offset-2 hover:underline"
          >
            {HOSPITAL_INFO.phones[0].display}
          </a>
          <span className="text-slate-400 hidden sm:inline">|</span>
          <a
            href={HOSPITAL_INFO.phones[1].href}
            className="hidden sm:inline font-semibold text-[#004D49] hover:text-[#005450] underline-offset-2 hover:underline"
          >
            {HOSPITAL_INFO.phones[1].display}
          </a>
        </div>

        <div className="hidden md:flex items-center gap-4 text-xs">
          <span className="text-[#004D49]/80 font-medium">
            Mithapur, Patna &bull; Hospital Est. 1985 &bull; Institutes Est.
            2013
          </span>
          <Link
            href="/book-appointment"
            className="font-bold text-[#005450] hover:underline"
          >
            Book OPD &rsaquo;
          </Link>
        </div>
      </div>
    </div>
  );
}
