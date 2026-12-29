import type { Metadata } from "next";
import { PhoneCall, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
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
              <div className="bg-white border border-[#E5E3DC] rounded-2xl p-6 sm:p-8 space-y-5">
                <h2 className="text-xl font-bold text-[#004D49]">
                  Hospital Contact Details
                </h2>

                <div className="space-y-4 text-sm text-slate-600">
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
                    <PhoneCall className="w-5 h-5 text-[#005450] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#004D49]">
                        Phone Numbers
                      </p>
                      {HOSPITAL_INFO.phones.map((p) => (
                        <p key={p.raw}>
                          <a
                            href={p.href}
                            className="text-[#005450] font-semibold hover:underline"
                          >
                            {p.display}
                          </a>{" "}
                          <span className="text-xs text-slate-500">
                            ({p.label})
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#005450] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#004D49]">Email</p>
                      <a
                        href={`mailto:${HOSPITAL_INFO.email}`}
                        className="text-[#005450] font-semibold hover:underline"
                      >
                        {HOSPITAL_INFO.email}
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

                  <div className="pt-2 border-t border-[#E5E3DC]">
                    <p className="font-semibold text-[#004D49] mb-1.5">
                      Official Social Page
                    </p>
                    <a
                      href={HOSPITAL_INFO.socialLinks[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#005450] font-semibold hover:underline"
                    >
                      <span>Facebook — Sri Raj Trust Hospital</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden shadow-xs">
            <iframe
              title="Sri Raj Trust Hospital Location Map"
              src={HOSPITAL_INFO.address.mapEmbedUrl}
              className="w-full h-80 sm:h-96 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
