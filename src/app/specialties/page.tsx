import type { Metadata } from "next";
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
      <PageHeader
        title="Medical Specialties"
        description="Explore 14 surgical, medical, trauma, and diagnostic departments serving Patna with 24/7 specialist care."
        breadcrumbLabel="Specialties"
      />
      <section className="py-8 sm:py-12 bg-white min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SpecialtiesDirectory />
        </div>
      </section>
    </>
  );
}