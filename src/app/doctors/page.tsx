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
      <PageHeader
        title="Our Medical Team"
        description="Experienced specialists and consultants dedicated to compassionate, evidence-based care."
        breadcrumbLabel="Doctors"
      />
      <section className="py-8 sm:py-10 pb-20 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DoctorsDirectory />
        </div>
      </section>
    </>
  );
}
