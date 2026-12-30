import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      <section className="bg-white py-12 sm:py-16 border-b border-[#E5E3DC]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] text-xs font-semibold">
              Est. 2013 &bull; Admission Open (Call +91 91624 13233)
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#004D49] leading-[1.12]">
              Nursing &amp; Paramedical Training in Patna
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Established in <strong>2013</strong> under{" "}
              <strong>Sri Raj Aspatal Educational Welfare And Charitable Trust</strong>,{" "}
              <strong>Sri Raj Nursing Training Institute</strong> and{" "}
              <strong>Sri Raj Paramedical Institute</strong> combine classroom
              instruction with daily clinical rotations inside our own 24/7
              multispecialty hospital, separate hostels for boys &amp; girls, and{" "}
              <strong>Bihar Student Credit Card (BSCC)</strong> loan support.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#admission-inquiry"
                className="inline-flex items-center justify-center bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
              >
                Apply for Admission
              </a>
              <a
                href="#courses-offered"
                className="inline-flex items-center justify-center bg-white hover:bg-slate-50 border border-slate-300 text-[#004D49] font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Compare Courses
              </a>
              <Link
                href="/faculty"
                className="inline-flex items-center justify-center bg-[#EFF4F2] hover:bg-[#DCE6E1] border border-[#DCE6E1] text-[#004D49] font-semibold px-6 py-3 rounded-full text-sm transition-colors"
              >
                Know Your Faculty
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[5/4] rounded-xl overflow-hidden shadow-lg border border-[#E5E3DC] bg-[#EFF4F2]">
              <Image
                src="/images/skills-lab.png"
                alt="Sri Raj Nursing & Paramedical Students with Faculty in Patna"
                fill
                priority
                className="object-cover object-center"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="py-14 sm:py-18 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NursingParamedicalView />
        </div>
      </section>
    </>
  );
}
