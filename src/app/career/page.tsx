import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CareerSection } from "@/components/CareerForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the medical, nursing, and paramedical team at Sri Raj Trust Hospital, Mithapur, Patna.",
  alternates: { canonical: "/career" },
};

export default function CareerPage() {
  return (
    <>
      {/* Mobile-only Emerald Page Header */}
      <section className="md:hidden bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-3">
        <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
          Hospital &amp; Institute Recruitment
        </span>
        <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
          Careers at Sri Raj Trust
        </h1>
        <p className="text-sm text-[#BBEDDD] leading-relaxed">
          Join our dedicated team of doctors, nurses, paramedics, and
          healthcare administrators in Patna.
        </p>
      </section>

      {/* Tablet & Desktop PageHeader */}
      <div className="hidden md:block">
        <PageHeader
          title="Careers at Sri Raj Trust Hospital"
          description="Join our dedicated team of doctors, nurses, paramedics, and healthcare administrators in Patna."
          breadcrumbLabel="Career"
        />
      </div>

      <section className="py-6 md:py-12 pb-20 bg-[#F9FAF7] md:bg-[#F8F7F4]">
        <div className="hidden md:block mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#20574F]/15 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#20574F] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#20574F]" aria-hidden="true" />
            Hospital &amp; Institute Recruitment
          </div>
        </div>
        <CareerSection />
      </section>
    </>
  );
}
