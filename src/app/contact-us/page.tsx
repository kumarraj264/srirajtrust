import type { Metadata } from "next";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Share2,
  AlertCircle,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { HOSPITAL_INFO } from "@/data/hospital";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sri Raj Trust Hospital in Mithapur, Patna. Call our 24/7 helpline (+91 91555 58888), email srthospital@gmail.com, or get directions.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  const emergencyPhone = HOSPITAL_INFO.phones[0];
  const opdPhone = HOSPITAL_INFO.phones[1];

  return (
    <>
      {/* Mobile-only Emerald Page Header */}
      <section className="md:hidden bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-3">
        <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
          Mithapur, Patna
        </span>
        <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
          Contact Us
        </h1>
        <p className="text-sm text-[#BBEDDD] leading-relaxed">
          Reach our 24/7 emergency &amp; reception helpline, admission office,
          or OPD desk in Mithapur, Patna.
        </p>
      </section>

      {/* Tablet & Desktop PageHeader */}
      <div className="hidden md:block">
        <PageHeader
          title="Contact Us"
          description="Reach our 24/7 emergency & reception helpline or OPD desk in Mithapur, Patna."
          breadcrumbLabel="Contact Us"
        />
      </div>

      <section className="py-6 md:py-12 pb-20 bg-[#F9FAF7] md:bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-10">
          {/* Mobile-only Direct Call Cards */}
          <div className="md:hidden flex flex-col gap-3">
            <article className="p-4 rounded-xl border border-[#C0C8C4] bg-[#FFDAD6] text-[#410002] flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider">
                24/7 Emergency &amp; Reception
              </span>
              <span className="text-lg font-bold tabular-nums">
                {emergencyPhone.display}
              </span>
              <a
                href={emergencyPhone.href}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-4 py-2 rounded-full bg-[#BA1A1A] text-white font-bold text-sm"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Call Emergency</span>
              </a>
            </article>

            <article className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-3">
              <span className="text-xs font-bold text-[#005450] uppercase tracking-wider">
                OPD &amp; Admission Desk
              </span>
              <a
                href={opdPhone.href}
                className="text-lg font-bold text-[#1A1C1B] tabular-nums hover:underline"
              >
                {opdPhone.display}
              </a>
              <p className="text-xs text-[#404945] leading-relaxed">
                {HOSPITAL_INFO.address.full}
              </p>
              <a
                href={HOSPITAL_INFO.address.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-4 py-2 rounded-full border border-[#C0C8C4] bg-white text-[#004D49] font-bold text-sm"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Get Campus Directions</span>
              </a>
            </article>
          </div>

          {/* Tablet & Desktop Compact Emergency Contact Strip */}
          <div className="hidden md:flex rounded-2xl border border-red-200/80 bg-white p-4 sm:p-5 shadow-xs flex-col lg:flex-row lg:items-center justify-between gap-4 min-w-0">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200/70 text-red-700 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-red-700">
                  24/7 Emergency &amp; Reception
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#004D49] break-words">
                  Immediate hospital reception assistance:{" "}
                  <span className="font-bold text-slate-900 whitespace-nowrap">
                    {emergencyPhone.display}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
              <a
                href={emergencyPhone.href}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-bold px-5 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Call Emergency</span>
              </a>
              <a
                href={opdPhone.href}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#005450]/25 bg-[#F8F7F4] hover:bg-[#EFF4F2] text-[#004D49] text-sm font-semibold px-5 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
              >
                <PhoneCall className="w-4 h-4 text-[#005450] shrink-0" />
                <span>OPD: {opdPhone.display}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5 min-w-0">
              <div className="bg-white border border-[#E5E3DC] rounded-2xl p-5 sm:p-8 shadow-xs min-w-0">
                <h2 className="text-xl font-bold text-[#004D49]">
                  Hospital Contact Details
                </h2>

                <div className="mt-5 divide-y divide-[#E5E3DC]">
                  {/* 1. Emergency & Reception */}
                  <a
                    href={emergencyPhone.href}
                    className="group flex items-center justify-between gap-3 min-h-[44px] py-3.5 first:pt-0 hover:bg-[#F8F7F4]/70 -mx-2 px-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-200/70 text-red-700 flex items-center justify-center shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          {emergencyPhone.label}
                        </p>
                        <p className="text-sm font-bold text-[#004D49] group-hover:text-red-700 transition-colors break-words">
                          {emergencyPhone.display}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-red-700 shrink-0">
                      Call
                    </span>
                  </a>

                  {/* 2. OPD & Appointment Desk */}
                  <a
                    href={opdPhone.href}
                    className="group flex items-center justify-between gap-3 min-h-[44px] py-3.5 hover:bg-[#F8F7F4]/70 -mx-2 px-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          {opdPhone.label}
                        </p>
                        <p className="text-sm font-bold text-[#004D49] break-words">
                          {opdPhone.display}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#005450] shrink-0">
                      Call
                    </span>
                  </a>

                  {/* 3. Official Email */}
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="group flex items-center justify-between gap-3 min-h-[44px] py-3.5 hover:bg-[#F8F7F4]/70 -mx-2 px-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          Official Email
                        </p>
                        <p className="text-sm font-bold text-[#004D49] min-w-0 break-all sm:break-words">
                          {HOSPITAL_INFO.email}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#005450] shrink-0">
                      Email
                    </span>
                  </a>

                  {/* 4. Hospital Address */}
                  <div className="flex items-start gap-3 py-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-sm">
                      <p className="text-xs font-medium text-slate-500">
                        Hospital Address
                      </p>
                      <p className="mt-0.5 font-medium text-slate-700 leading-relaxed min-w-0 break-words">
                        {HOSPITAL_INFO.address.full}
                      </p>
                    </div>
                  </div>

                  {/* 5. Opening Hours */}
                  <div className="flex items-start gap-3 py-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-sm space-y-1">
                      <p className="text-xs font-medium text-slate-500">
                        Opening Hours
                      </p>
                      <p className="font-semibold text-[#004D49]">
                        Emergency: {HOSPITAL_INFO.hours.emergency}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed break-words">
                        OPD: {HOSPITAL_INFO.hours.opd}
                      </p>
                    </div>
                  </div>

                  {/* Official Social Page */}
                  <a
                    href={HOSPITAL_INFO.socialLinks[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 min-h-[44px] pt-3.5 pb-1 hover:bg-[#F8F7F4]/70 -mx-2 px-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          Official Social Page
                        </p>
                        <p className="text-sm font-bold text-[#004D49] min-w-0 break-words">
                          Facebook — Sri Raj Trust Hospital
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#005450] shrink-0" />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Cohesive Location & Embedded Google Map */}
          <div className="bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden shadow-xs w-full min-w-0">
            <div className="px-5 py-4 sm:px-6 border-b border-[#E5E3DC] bg-[#F8F7F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-[#004D49]">
                    {HOSPITAL_INFO.name} — Mithapur Campus
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 min-w-0 break-words">
                    {HOSPITAL_INFO.address.full}
                  </p>
                </div>
              </div>
              <a
                href={HOSPITAL_INFO.address.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#005450]/30 bg-white hover:bg-[#EFF4F2] text-[#005450] text-sm font-semibold transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
            <div className="w-full overflow-hidden bg-[#EFF4F2]">
              <iframe
                title="Sri Raj Trust Hospital Location Map"
                src={HOSPITAL_INFO.address.mapEmbedUrl}
                className="w-full max-w-full h-[240px] sm:h-[340px] lg:h-[380px] border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
