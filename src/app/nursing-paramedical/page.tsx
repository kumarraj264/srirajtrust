import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, BedDouble, Hospital } from "lucide-react";
import { NursingParamedicalView } from "@/components/NursingParamedicalView";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Nursing & Paramedical Institutes",
  description:
    "Explore GNM, ANM, DMLT, OT Technician, and Physiotherapy programs at Sri Raj Nursing Training Institute and Sri Raj Paramedical Institute in Patna.",
  alternates: { canonical: "/nursing-paramedical" },
};

export default function NursingParamedicalPage() {
  return (
    <>
      <section className="bg-[#FAF9F6] py-8 sm:py-12 border-b border-[#E5E3DC]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-emerald-700">
              <span>About Our Institute</span>
              <span aria-hidden="true" className="text-slate-300">
                &bull;
              </span>
              <span className="text-[#005450] normal-case tracking-normal font-semibold">
                Admission Open (+91 91624 13233)
              </span>
            </div>

            <h1 className="text-[clamp(1.625rem,1.2rem+2vw,2.75rem)] font-bold text-[#004D49] leading-[1.15] break-words">
              Nursing &amp; Paramedical{" "}
              <span className="sm:block">Training in Patna</span>
            </h1>
            <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#005450] to-emerald-500" />

            <p className="text-[clamp(0.9375rem,0.9rem+0.25vw,1.0625rem)] text-slate-600 leading-[1.7] max-w-xl">
              Established in <strong className="text-[#004D49]">2013</strong>{" "}
              under{" "}
              <strong className="text-[#004D49]">
                Sri Raj Aspatal Educational Welfare And Charitable Trust
              </strong>
              ,{" "}
              <strong className="text-[#004D49]">
                Sri Raj Nursing Training Institute
              </strong>{" "}
              and{" "}
              <strong className="text-[#004D49]">
                Sri Raj Paramedical Institute
              </strong>{" "}
              combine classroom instruction with daily clinical rotations inside
              our own 24/7 multispecialty hospital, separate hostels for boys
              &amp; girls, and{" "}
              <strong className="text-[#004D49]">
                Bihar Student Credit Card (BSCC)
              </strong>{" "}
              loan support.
            </p>

            {/* Compact Trust-Indicator Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {[
                { icon: Award, label: "Established in 2013" },
                { icon: Hospital, label: "Hospital-Based Training" },
                { icon: BedDouble, label: "Separate Boys & Girls Hostels" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 min-h-[44px] rounded-xl bg-white border border-[#E5E3DC] px-3 py-2 shadow-2xs min-w-0"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-semibold text-[#004D49] leading-tight min-w-0 break-words">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#admission-inquiry"
                className="inline-flex items-center justify-center min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors shadow-xs text-center"
              >
                Apply for Admission
              </a>
              <a
                href="#courses-offered"
                className="inline-flex items-center justify-center min-h-[44px] bg-white hover:bg-[#EFF4F2] border border-[#DCE6E1] text-[#004D49] font-semibold px-5 py-2.5 rounded-full text-sm transition-colors text-center"
              >
                Compare Courses
              </a>
              <Link
                href="/faculty"
                className="inline-flex items-center justify-center min-h-[44px] bg-[#EFF4F2] hover:bg-[#DCE6E1] border border-[#DCE6E1] text-[#004D49] font-semibold px-5 py-2.5 rounded-full text-sm transition-colors text-center"
              >
                Know Your Faculty
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <figure className="group bg-white rounded-2xl p-2.5 border border-[#DCE6E1] shadow-md">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#EFF4F2]">
                <Image
                  src="/images/skills-lab.webp"
                  alt="Sri Raj Nursing & Paramedical Students with Faculty in Patna"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="px-2 pt-2.5 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-[#004D49]">
                  Our Learning Community
                </span>
                <span className="text-[11px] text-emerald-700 font-medium">
                  Mithapur Campus, Patna
                </span>
              </figcaption>
            </figure>
          </div>
        </ScrollReveal>
      </section>

      <section className="py-8 sm:py-14 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NursingParamedicalView />
        </div>
      </section>
    </>
  );
}
