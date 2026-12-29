"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SPECIALTIES } from "@/data/specialties";

export function SpecialtiesDirectory() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {SPECIALTIES.map((spec) => (
        <article
          key={spec.id}
          id={spec.id}
          className="scroll-mt-24 group flex flex-col items-center text-center"
        >
          <Link
            href={`/book-appointment?specialty=${encodeURIComponent(spec.name)}`}
            className="w-full"
          >
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-[#E5E3DC] shadow-xs group-hover:shadow-md transition-all">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={spec.image}
                alt={spec.name}
                loading="lazy"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== window.location.origin + spec.fallback) {
                    img.src = spec.fallback;
                  }
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>

          <h2 className="mt-4 text-base sm:text-lg font-bold text-[#004D49] uppercase tracking-wide">
            {spec.name}
          </h2>

          <Link
            href={`/book-appointment?specialty=${encodeURIComponent(spec.name)}`}
            className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#005450] transition-colors"
          >
            <span>Book Visit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </article>
      ))}
    </div>
  );
}
