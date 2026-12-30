import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  PhoneCall,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { HOSPITAL_INFO } from "@/data/hospital";

export const metadata: Metadata = {
  title: "Health Insurance Policy",
  description:
    "Health insurance guidance, cashless & reimbursement claim support, and required documents at Sri Raj Trust Hospital, Patna.",
  alternates: { canonical: "/health-insurance-policy" },
};

export default function HealthInsurancePolicyPage() {
  return (
    <>
      <PageHeader
        title="Health Insurance Policy & Claims"
        description="Dedicated guidance for cashless hospitalization, reimbursement documentation, and insurance desk coordination."
        breadcrumbLabel="Health Insurance Policy"
      />

      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5">
              <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,2rem)] font-bold text-[#004D49] leading-tight">
                Hassle-Free Insurance &amp; Claim Assistance
              </h2>
              <p className="text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] text-slate-600 leading-relaxed">
                At <strong>{HOSPITAL_INFO.name}</strong>, we understand that
                medical emergencies bring financial as well as emotional stress.
                Our Insurance &amp; Billing Desk assists patients and families
                with necessary hospital documentation, discharge summaries, and
                itemized bills for smooth claim processing.
              </p>
              <p className="text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] text-slate-600 leading-relaxed">
                Whether you are seeking pre-authorization support for a planned
                surgery or reimbursement paperwork after emergency admission,
                our team guides you step-by-step.
              </p>
            </div>

            <div className="lg:col-span-5 min-w-0 bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl p-5 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#005450] font-bold">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>Insurance Helpdesk</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Please contact our reception desk before planned admission to
                verify your policy coverage and TPA requirements.
              </p>
              <div className="space-y-1 text-sm min-w-0">
                <div className="flex flex-wrap items-center gap-x-2">
                  <strong>Phone:</strong>
                  <a
                    href={HOSPITAL_INFO.phones[1].href}
                    className="inline-flex items-center min-h-[44px] text-[#005450] font-semibold hover:underline"
                  >
                    {HOSPITAL_INFO.phones[1].display}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 min-w-0">
                  <strong>Email:</strong>
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="inline-flex items-center min-h-[44px] text-[#005450] font-semibold hover:underline break-all"
                  >
                    {HOSPITAL_INFO.email}
                  </a>
                </div>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] gap-2 bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Contact Insurance Desk</span>
              </Link>
            </div>
          </div>

          {/* Required Documents & Claim Process */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="min-w-0 p-5 sm:p-7 rounded-xl border border-[#E5E3DC] bg-[#F8F7F4] space-y-4">
              <div className="flex items-center gap-2.5 text-[#004D49]">
                <FileText className="w-5 h-5 text-[#005450] shrink-0" />
                <h3 className="text-[clamp(1.125rem,1.02rem+0.5vw,1.375rem)] font-bold">
                  Documents Checklist
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {[
                  "Active Health Insurance Policy Card / E-Card",
                  "Government Photo ID of Patient (Aadhaar / PAN / Voter ID)",
                  "Doctor's Admission Advice & Diagnostic Reports",
                  "Previous Medical History / Discharge Papers (if applicable)",
                  "Policyholder ID & Claim Form (for reimbursement)",
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span className="break-words">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 p-5 sm:p-7 rounded-xl border border-[#E5E3DC] bg-[#F8F7F4] space-y-4">
              <div className="flex items-center gap-2.5 text-[#004D49]">
                <ClipboardList className="w-5 h-5 text-[#005450] shrink-0" />
                <h3 className="text-[clamp(1.125rem,1.02rem+0.5vw,1.375rem)] font-bold">
                  Claim Support Steps
                </h3>
              </div>
              <ol className="space-y-3 text-sm text-slate-700 list-decimal list-inside leading-relaxed">
                <li>
                  Share your insurance policy details at the admission/billing
                  counter upon arrival.
                </li>
                <li>
                  Our desk prepares the hospital estimate, clinical notes, and
                  pre-authorization packet.
                </li>
                <li>
                  For reimbursement claims, collect your attested discharge
                  summary, final itemized bill, and lab reports at discharge.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
