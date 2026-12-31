import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DoctorsDirectory } from "@/components/DoctorsDirectory";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the experienced consultants, surgeons, and physicians at Sri Raj Trust Hospital, Mithapur, Patna.",
  alternates: { canonical: "/doctors" },
};

export default function DoctorsPage() {
  return (
    <>
      {/* Mobile-only Emerald Page Header */}
      <section className="md:hidden bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-3">
        <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
          Specialist Doctors
        </span>
        <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
          Our Medical Team
        </h1>
        <p className="text-sm text-[#BBEDDD] leading-relaxed">
          Experienced specialists and consultants dedicated to compassionate,
          evidence-based care in Mithapur, Patna.
        </p>
      </section>

      {/* Tablet & Desktop PageHeader */}
      <div className="hidden md:block">
        <PageHeader
          title="Our Medical Team"
          description="Experienced specialists and consultants dedicated to compassionate, evidence-based care."
          breadcrumbLabel="Doctors"
        />
      </div>

      <section className="py-6 md:py-10 pb-20 bg-[#F9FAF7] md:bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DoctorsDirectory />
        </div>
      </section>
    </>
  );
}
