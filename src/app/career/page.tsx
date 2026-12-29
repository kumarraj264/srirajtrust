import type { Metadata } from "next";
import { Stethoscope, HeartHandshake, FlaskConical } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CareerForm } from "@/components/CareerForm";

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

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <CareerForm />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#0A2540]">
                Departments Frequently Hiring
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Stethoscope className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0A2540]">
                      Medical Officers & Consultants
                    </p>
                    <p className="text-slate-600 text-xs">
                      Emergency Duty Doctors (MBBS) & Visiting Specialists
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HeartHandshake className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0A2540]">
                      Nursing & Ward Care
                    </p>
                    <p className="text-slate-600 text-xs">
                      GNM / B.Sc. Nursing, ICU & OT Staff Nurses
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FlaskConical className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0A2540]">
                      Paramedical & Diagnostics
                    </p>
                    <p className="text-slate-600 text-xs">
                      Lab Technicians, X-Ray / OT Technicians, Pharmacists
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
