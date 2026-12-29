import type { Metadata } from "next";
import { SpecialtiesDirectory } from "@/components/SpecialtiesDirectory";

export const metadata: Metadata = {
  title: "Our Medical Specialties",
  description:
    "Explore all 14 medical specialties at Sri Raj Trust Hospital, Patna including General Surgery, Laparoscopic Surgery, Ophthalmology, Dental, Obstetrics & Gynaecology, Orthopedics, Neurology, and more.",
  alternates: { canonical: "/specialties" },
};

export default function SpecialtiesPage() {
  return (
    <section className="py-12 sm:py-16 bg-white min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#004D49] uppercase tracking-wide">
            Our Medical Specialties
          </h1>
        </div>

        <SpecialtiesDirectory />
      </div>
    </section>
  );
}
