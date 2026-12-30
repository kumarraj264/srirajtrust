import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FacultyDirectory } from "@/components/FacultyDirectory";

export const metadata: Metadata = {
  title: "Know Your Faculty",
  description:
    "Meet the Nursing and Paramedical teaching staff, principals, professors, tutors, and clinical instructors at Sri Raj Nursing & Paramedical Institute, Patna.",
  alternates: { canonical: "/faculty" },
};

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        title="Know Your Faculty"
        description="Experienced principals, professors, tutors, and clinical instructors guiding our Nursing & Paramedical batches."
        breadcrumbLabel="Know Your Faculty"
      />
      <section className="py-8 sm:py-12 bg-white min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FacultyDirectory />
        </div>
      </section>
    </>
  );
}
