import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { HOSPITAL_INFO } from "@/data/hospital";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Sri Raj Trust Hospital website visitors, appointment requests, and career applications.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="How Sri Raj Trust Hospital collects, uses, and protects your personal and inquiry information."
        breadcrumbLabel="Privacy Policy"
      />
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6 text-slate-700 leading-relaxed text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] min-w-0 break-words">
          <p>
            <strong>{HOSPITAL_INFO.name}</strong> (managed by{" "}
            {HOSPITAL_INFO.legalTrustName}) respects your privacy and is
            committed to safeguarding the personal information you share through{" "}
            <span className="break-all">{HOSPITAL_INFO.domain}</span>.
          </p>
          <h2 className="text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] font-bold text-[#004D49]">
            1. Information We Collect
          </h2>
          <p>
            When you submit an appointment request, contact inquiry, or career
            application, we collect only the details you provide—such as your
            name, phone number, email address, preferred department/doctor, and
            uploaded resume.
          </p>
          <h2 className="text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] font-bold text-[#004D49]">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly to schedule OPD consultations,
            respond to medical or insurance inquiries, or evaluate job
            applications. We do not sell, rent, or trade your personal data with
            third-party marketers.
          </p>
          <h2 className="text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] font-bold text-[#004D49]">
            3. Data Security &amp; Contact
          </h2>
          <p>
            All website traffic is served over HTTPS with strict security
            headers. If you wish to update or delete your submitted inquiry
            details, please contact us at{" "}
            <a
              href={`mailto:${HOSPITAL_INFO.email}`}
              className="inline-flex items-center min-h-[44px] text-[#005450] font-semibold underline break-all"
            >
              {HOSPITAL_INFO.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
