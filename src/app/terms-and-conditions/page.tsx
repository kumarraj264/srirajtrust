import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { HOSPITAL_INFO } from "@/data/hospital";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using the Sri Raj Trust Hospital website and online appointment request services.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        description="Guidelines for using Sri Raj Trust Hospital's online portal and appointment request services."
        breadcrumbLabel="Terms & Conditions"
      />
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6 text-slate-700 leading-relaxed text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] min-w-0 break-words">
          <h2 className="text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] font-bold text-[#004D49]">
            1. Medical Disclaimer
          </h2>
          <p>
            Information published on{" "}
            <span className="break-all">{HOSPITAL_INFO.domain}</span> is
            intended for general patient awareness and hospital service
            guidance. It does not replace an in-person clinical examination or
            diagnosis by a qualified physician. In a medical emergency, please
            visit our 24/7 Emergency Wing or call{" "}
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="inline-flex items-center min-h-[44px] text-[#005450] font-semibold underline"
            >
              {HOSPITAL_INFO.phones[0].display}
            </a>
            .
          </p>
          <h2 className="text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] font-bold text-[#004D49]">
            2. Online Appointment Requests
          </h2>
          <p>
            Submitting the online appointment form generates a consultation
            request. Final OPD slot confirmation is subject to doctor
            availability and confirmation from our reception desk.
          </p>
          <h2 className="text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] font-bold text-[#004D49]">
            3. Intellectual Property &amp; External Links
          </h2>
          <p>
            Links to our sister institutions (Sri Raj Nursing Training Institute
            and Sri Raj Paramedical Institute) are provided for convenience.
          </p>
        </div>
      </section>
    </>
  );
}
