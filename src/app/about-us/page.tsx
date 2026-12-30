import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, GraduationCap, Microscope } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sri Raj Trust Hospital (Est. 1985) in Mithapur, Patna, Director Dr. N.P. Priyedershy, and our integrated hospital, nursing, and paramedical ecosystem.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <>
      {/* Hero Split */}
      <section className="bg-white py-12 sm:py-16 border-b border-[#E5E3DC]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] text-xs font-semibold">
              Established {HOSPITAL_INFO.establishedYear} &bull; Patna, Bihar
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#004D49] leading-[1.12]">
              Guiding light of healthcare &amp; medical education
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Sri Raj Trust Hospital operates under the{" "}
              <strong className="text-[#004D49]">
                {HOSPITAL_INFO.legalTrustName}
              </strong>
              , uniting multispecialty clinical care with accredited nursing
              and paramedical training in Mithapur.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-88 rounded-xl overflow-hidden shadow-lg border border-[#E5E3DC] bg-[#EFF4F2]">
              <Image
                src="/images/hospital-building-bg.jpg"
                alt="Sri Raj Trust Hospital Building in Mithapur, Patna"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Leadership Message */}
      <section
        id="vision-mission"
        className="py-16 sm:py-20 bg-[#F8F7F4] scroll-mt-24"
      >
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <figure className="w-full max-w-[280px] sm:max-w-[300px] rounded-xl overflow-hidden shadow-md border border-[#E5E3DC] bg-white">
              <div className="relative w-full aspect-[4/5] bg-[#EFF4F2]">
                <Image
                  src="/images/director-portrait.jpg"
                  alt="Dr. N.P. Priyedershy, Director & Chief Laparoscopic Surgeon"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-[#E5E3DC] bg-white">
                <p className="text-sm font-bold text-[#004D49]">
                  {HOSPITAL_INFO.director.name}
                </p>
                <p className="text-xs font-medium text-[#005450]">
                  Director &amp; Chief Laparoscopic Surgeon
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#005450]">
              Leadership Message
            </p>
            <h2 className="text-3xl font-bold text-[#004D49]">
              {HOSPITAL_INFO.director.name}
            </h2>
            <p className="text-sm font-bold text-[#005450]">
              Director &amp; Chief Laparoscopic Surgeon
            </p>
            <p className="text-slate-600 leading-relaxed">
              For nearly four decades, our mission has been straightforward:
              bring ethical, affordable surgical and emergency care to families
              across Patna and Bihar, while preparing the next generation of
              nurses and paramedical technicians with real bedside experience.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2">
              {[
                { value: "1985", label: "Trust Founded" },
                { value: "14+", label: "Clinical Specialties" },
                { value: "24/7", label: "Emergency & Lab" },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="bg-white border border-[#E5E3DC] rounded-xl p-4 sm:p-5 text-center"
                >
                  <p className="text-2xl font-bold text-[#004D49]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Three Pillars Dark Navy Section */}
      <section
        id="why-choose-us"
        className="bg-[#004D49] text-white py-16 sm:py-20 scroll-mt-24"
      >
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-teal-300">
              Our Three Pillars
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">
              One integrated ecosystem in Mithapur
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/specialties"
              className="bg-[#005450]/65 hover:bg-[#005450] border border-teal-700/50 rounded-xl p-6 space-y-3 text-center flex flex-col items-center transition-colors"
            >
              <Building2 className="w-6 h-6 text-teal-300" />
              <h3 className="text-lg font-bold">Sri Raj Trust Hospital</h3>
              <p className="text-sm text-teal-100 leading-relaxed">
                24/7 trauma care, laparoscopic surgery, maternity, neurology,
                orthopedics, and cashless insurance support.
              </p>
            </Link>

            <Link
              href="/nursing-paramedical"
              className="bg-[#005450]/65 hover:bg-[#005450] border border-teal-700/50 rounded-xl p-6 space-y-3 text-center flex flex-col items-center transition-colors"
            >
              <GraduationCap className="w-6 h-6 text-teal-300" />
              <h3 className="text-lg font-bold">Nursing Training Institute</h3>
              <p className="text-sm text-teal-100 leading-relaxed">
                Established in 2013. Accredited GNM, ANM, and B.Sc. Nursing
                programs with supervised ward rotations and placement support.
              </p>
            </Link>

            <Link
              href="/nursing-paramedical"
              className="bg-[#005450]/65 hover:bg-[#005450] border border-teal-700/50 rounded-xl p-6 space-y-3 text-center flex flex-col items-center transition-colors"
            >
              <Microscope className="w-6 h-6 text-teal-300" />
              <h3 className="text-lg font-bold">Paramedical Institute</h3>
              <p className="text-sm text-teal-100 leading-relaxed">
                Established in 2013. Hands-on BMLT, BPT, BRIT, BHM, BOPT
                degrees and DMLT, DOTA, DPT, DMRT, DSI, CMD diplomas inside live
                hospital units.
              </p>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
