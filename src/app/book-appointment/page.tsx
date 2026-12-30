import type { Metadata } from "next";
import Image from "next/image";
import { PhoneCall, ShieldCheck, Ambulance } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { AppointmentForm } from "@/components/AppointmentForm";
import { HOSPITAL_INFO } from "@/data/hospital";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule an OPD consultation or reach our 24/7 Trauma, Accident & Ambulance Helpline at Sri Raj Trust Hospital, Mithapur, Patna.",
  alternates: { canonical: "/book-appointment" },
};

interface BookAppointmentPageProps {
  searchParams: Promise<{ specialty?: string; doctor?: string }>;
}

export default async function BookAppointmentPage({
  searchParams,
}: BookAppointmentPageProps) {
  const params = await searchParams;

  return (
    <>
      <PageHeader
        title="Book an OPD Appointment"
        description="Schedule an outpatient consultation or reach our 24/7 Trauma, Accident & Ambulance Helpline."
        breadcrumbLabel="Book Appointment"
      />

      <section className="py-10 sm:py-14 bg-[#F8F7F4] min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Emergency Helpline Banner (Stitch UI) */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <Ambulance className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-red-800">
                  24/7 Trauma, Accident &amp; Ambulance Helpline
                </h2>
                <p className="text-xs sm:text-sm text-red-700 mt-0.5">
                  Immediate emergency admission at Bangali Tola Bus Stand Rd, near
                  Jakkanpur Police Station, Mithapur, Patna.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={HOSPITAL_INFO.phones[0].href}
                className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{HOSPITAL_INFO.phones[0].display}</span>
              </a>
              <a
                href={HOSPITAL_INFO.phones[1].href}
                className="inline-flex items-center gap-2 bg-white hover:bg-red-50 border border-red-200 text-[#004D49] font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-colors"
              >
                <span>{HOSPITAL_INFO.phones[1].display}</span>
              </a>
            </div>
          </div>

          {/* Main 2-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <AppointmentForm
                initialSpecialty={params.specialty || ""}
                initialDoctor={params.doctor || ""}
              />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-[#E5E3DC] p-5 sm:p-6 space-y-4 shadow-xs">
                <div className="relative h-48 rounded-xl overflow-hidden bg-[#EFF4F2]">
                  <Image
                    src="/images/emergency-wing.png"
                    alt="Sri Raj Trust Hospital Emergency & Diagnostic Reception"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold text-[#004D49]">
                    Mithapur Campus &amp; Timings
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <strong className="text-[#004D49]">Address:</strong>{" "}
                    {HOSPITAL_INFO.address.full}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    <strong className="text-[#004D49]">
                      Emergency &amp; Pharmacy:
                    </strong>{" "}
                    Open 24 Hours / 7 Days
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    <strong className="text-[#004D49]">Email:</strong>{" "}
                    <a
                      href={`mailto:${HOSPITAL_INFO.email}`}
                      className="text-[#005450] font-medium hover:underline"
                    >
                      {HOSPITAL_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E5E3DC] p-5 sm:p-6 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#004D49] font-bold text-sm sm:text-base">
                  <ShieldCheck className="w-5 h-5 text-[#005450]" />
                  <span>Health Insurance &amp; TPA Desk</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Dedicated cashless insurance assistance desk available at Ground
                  Floor Reception for planned surgeries and emergency admissions.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
