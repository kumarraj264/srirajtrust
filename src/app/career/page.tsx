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
      <PageHeader
        title="Careers at Sri Raj Trust Hospital"
        description="Join our dedicated team of doctors, nurses, paramedics, and healthcare administrators in Patna."
        breadcrumbLabel="Career"
      />

      <section className="py-12 sm:py-16 bg-[#F8F7F4]">
        <CareerSection />
      </section>
    </>
  );
}
