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
      {/* Mobile-only Emerald Page Header */}
      <section className="md:hidden bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-3">
        <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
          OPD &amp; 24/7 Trauma Desk
        </span>
        <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
          Book an OPD Appointment
        </h1>
        <p className="text-sm text-[#BBEDDD] leading-relaxed">
          Schedule an outpatient consultation or reach our 24/7 Trauma,
          Accident &amp; Ambulance Helpline.
        </p>
      </section>

      {/* Tablet & Desktop PageHeader */}
      <div className="hidden md:block">
        <PageHeader
          title="Book an OPD Appointment"
          description="Schedule an outpatient consultation or reach our 24/7 Trauma, Accident & Ambulance Helpline."
          breadcrumbLabel="Book Appointment"
        />
      </div>

      <section className="py-6 md:py-14 bg-[#F9FAF7] md:bg-[#F8F7F4] min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-8">
          {/* Mobile-only Emergency Helpline Callout */}
          <div className="md:hidden p-4 rounded-xl border border-[#C0C8C4] bg-[#FFDAD6] text-[#410002] flex flex-col gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider">
              24/7 Trauma, Accident &amp; Ambulance
            </span>
            <p className="text-xs leading-relaxed">
              Immediate emergency admission at Bangali Tola Bus Stand Rd,
              Mithapur, Patna.
            </p>
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-4 py-2 rounded-full bg-[#BA1A1A] text-white font-bold text-sm tabular-nums"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Call {HOSPITAL_INFO.phones[0].display}</span>
            </a>
          </div>

          {/* Tablet & Desktop Emergency Helpline Banner */}
          <div className="hidden md:flex bg-red-50 border border-red-200 rounded-xl p-5 sm:p-6 flex-col lg:flex-row lg:items-center justify-between gap-4 min-w-0">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <Ambulance className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-bold text-red-800">
                  24/7 Trauma, Accident &amp; Ambulance Helpline
                </h2>
                <p className="text-xs sm:text-sm text-red-700 mt-0.5 break-words">
                  Immediate emergency admission at Bangali Tola Bus Stand Rd, near
                  Jakkanpur Police Station, Mithapur, Patna.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 w-full lg:w-auto shrink-0">
              <a
                href={HOSPITAL_INFO.phones[0].href}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>{HOSPITAL_INFO.phones[0].display}</span>
              </a>
              <a
                href={HOSPITAL_INFO.phones[1].href}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-white hover:bg-red-50 border border-red-200 text-[#004D49] font-bold px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 shrink-0 text-[#005450]" />
                <span>{HOSPITAL_INFO.phones[1].display}</span>
              </a>
            </div>
          </div>

          {/* Main 2-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0">
              <AppointmentForm
                initialSpecialty={params.specialty || ""}
                initialDoctor={params.doctor || ""}
              />
            </div>

            <aside className="lg:col-span-5 min-w-0 space-y-6">
              <div className="bg-white rounded-xl border border-[#E5E3DC] p-5 sm:p-6 space-y-4 shadow-xs min-w-0">
                <div className="relative h-48 rounded-xl overflow-hidden bg-[#EFF4F2]">
                  <Image
                    src="/images/emergency-wing.png"
                    alt="Sri Raj Trust Hospital Emergency & Diagnostic Reception"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-2.5 min-w-0">
                  <h3 className="text-lg font-bold text-[#004D49]">
                    Mithapur Campus &amp; Timings
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed min-w-0 break-words">
                    <strong className="text-[#004D49]">Address:</strong>{" "}
                    {HOSPITAL_INFO.address.full}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    <strong className="text-[#004D49]">
                      Emergency &amp; Pharmacy:
                    </strong>{" "}
                    Open 24 Hours / 7 Days
                  </p>
                  <div className="text-xs sm:text-sm text-slate-600 min-w-0">
                    <strong className="text-[#004D49]">Email:</strong>{" "}
                    <a
                      href={`mailto:${HOSPITAL_INFO.email}`}
                      className="inline-flex items-center min-h-[44px] text-[#005450] font-medium hover:underline min-w-0 break-all sm:break-words"
                    >
                      {HOSPITAL_INFO.email}
                    </a>
                  </div>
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
