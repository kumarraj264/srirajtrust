import type { Metadata } from "next";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Share2,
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
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We are available 24/7 for emergencies and during OPD hours for consultations and inquiries."
        breadcrumbLabel="Contact Us"
      />

      <section className="py-12 sm:py-16 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-8 space-y-5 shadow-xs">
                <h2 className="text-xl font-bold text-[#004D49]">
                  Hospital Contact Details
                </h2>

                {/* Tappable Phone, Email & Social Action Cards */}
                <div className="space-y-3">
                  {HOSPITAL_INFO.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={p.href}
                      className="flex items-center justify-between gap-3 min-h-[48px] rounded-xl border border-[#E5E3DC] bg-[#F8F7F4] hover:bg-[#EFF4F2] p-3.5 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#005450] text-white flex items-center justify-center shrink-0">
                          <PhoneCall className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500">
                            {p.label}
                          </p>
                          <p className="text-sm font-bold text-[#004D49]">
                            {p.display}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#005450] shrink-0">
                        Call
                      </span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="flex items-center justify-between gap-3 min-h-[48px] rounded-xl border border-[#E5E3DC] bg-[#F8F7F4] hover:bg-[#EFF4F2] p-3.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white border border-[#E5E3DC] text-[#005450] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          Official Email
                        </p>
                        <p className="text-sm font-bold text-[#004D49] truncate">
                          {HOSPITAL_INFO.email}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#005450] shrink-0">
                      Email
                    </span>
                  </a>

                  <a
                    href={HOSPITAL_INFO.socialLinks[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 min-h-[48px] rounded-xl border border-[#E5E3DC] bg-[#F8F7F4] hover:bg-[#EFF4F2] p-3.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white border border-[#E5E3DC] text-[#005450] flex items-center justify-center shrink-0">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          Official Social Page
                        </p>
                        <p className="text-sm font-bold text-[#004D49] truncate">
                          Facebook — Sri Raj Trust Hospital
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#005450] shrink-0" />
                  </a>
                </div>

                <div className="pt-2 border-t border-[#E5E3DC] space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#005450] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#004D49]">Address</p>
                      <p>{HOSPITAL_INFO.address.full}</p>
                      <a
                        href={HOSPITAL_INFO.address.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#005450] font-semibold mt-1 hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#005450] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#004D49]">Hours</p>
                      <p>{HOSPITAL_INFO.hours.emergency}</p>
                      <p className="text-xs text-slate-500">
                        {HOSPITAL_INFO.hours.opd}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden shadow-xs">
            <div className="px-5 py-4 sm:px-6 border-b border-[#E5E3DC] bg-[#F8F7F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#004D49]">
                    {HOSPITAL_INFO.name} — Mithapur Campus
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {HOSPITAL_INFO.address.full}
                  </p>
                </div>
              </div>
              <a
                href={HOSPITAL_INFO.address.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#005450]/30 bg-white hover:bg-[#EFF4F2] text-[#005450] text-xs sm:text-sm font-semibold transition-colors shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="bg-[#EFF4F2]">
              <iframe
                title="Sri Raj Trust Hospital Location Map"
                src={HOSPITAL_INFO.address.mapEmbedUrl}
                className="w-full h-80 sm:h-96 border-0 block"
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
