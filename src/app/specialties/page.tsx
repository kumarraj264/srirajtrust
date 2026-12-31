import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SpecialtiesDirectory } from "@/components/SpecialtiesDirectory";

export const metadata: Metadata = {
  title: "Medical Specialties",
  description:
    "Explore all 14 medical specialties at Sri Raj Trust Hospital, Patna including Trauma & Emergency, General & Laparoscopic Surgery, Ophthalmology, Dental, Obstetrics & Gynaecology, Orthopedics, Neurology, and more.",
  alternates: { canonical: "/specialties" },
};

export default function SpecialtiesPage() {
  return (
    <>
      {/* Mobile-only Emerald Page Header */}
      <section className="md:hidden bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-3">
        <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
          14 Clinical Units &bull; 24/7 Care
        </span>
        <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
          Medical Specialties
        </h1>
        <p className="text-sm text-[#BBEDDD] leading-relaxed">
          Explore 14 surgical, medical, trauma, and diagnostic departments
          serving Patna with 24/7 specialist care.
        </p>
      </section>

      {/* Tablet & Desktop PageHeader */}
      <div className="hidden md:block">
        <PageHeader
          title="Medical Specialties"
          description="Explore 14 surgical, medical, trauma, and diagnostic departments serving Patna with 24/7 specialist care."
          breadcrumbLabel="Specialties"
        />
      </div>

      <section className="py-6 md:py-12 bg-[#F9FAF7] md:bg-white min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-8">
          {/* Mobile Ayushman Bharat Gold Banner */}
          <article className="md:hidden p-4 rounded-xl border border-[#C0C8C4] bg-[#FECD70] text-[#412D00] flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider">
              Ayushman Bharat Yojana (PM-JAY)
            </span>
            <h2 className="text-[1.375rem] leading-tight font-bold">
              Free Surgeries for Ayushman Cardholders
            </h2>
            <p className="text-xs leading-relaxed">
              Covered procedures include Hydrocele, Hernia, Gallbladder Stones,
              Appendix, and Orthopedic (Bone) Surgeries under Ayushman Bharat
              Yojana.
            </p>
            <Link
              href="/book-appointment"
              className="inline-flex items-center justify-center min-h-[44px] w-full px-4 py-2 rounded-full bg-[#00241C] text-white font-bold text-sm"
            >
              Book Consultation
            </Link>
          </article>

          {/* Tablet & Desktop Ayushman Bharat Highlight */}
          <div className="hidden md:flex rounded-2xl border border-[#DCE6E1] bg-[#F8F7F4] p-5 sm:p-6 flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#005450] text-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#005450]">
                  Ayushman Bharat Yojana (PM-JAY)
                </p>
                <h2 className="text-base sm:text-lg font-bold text-[#004D49] leading-snug">
                  Free Surgeries for Ayushman Cardholders
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Covered procedures include{" "}
                  <strong className="text-[#004D49]">
                    Hydrocele, Hernia, Gallbladder Stones, Appendix, and
                    Orthopedic (Bone) Surgeries
                  </strong>{" "}
                  under Ayushman Bharat Yojana.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/book-appointment"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#005450] hover:bg-[#003D3A] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/health-insurance-policy"
                className="inline-flex items-center justify-center min-h-[44px] rounded-full border border-[#005450]/30 bg-white hover:bg-[#EFF4F2] text-[#004D49] text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors"
              >
                Insurance &amp; TPAs
              </Link>
            </div>
          </div>

          <SpecialtiesDirectory />
        </div>
      </section>
    </>
  );
}