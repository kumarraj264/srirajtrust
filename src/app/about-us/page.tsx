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
      {/* Mobile-only About Us Layout */}
      <div className="md:hidden bg-[#F9FAF7]">
        {/* Mobile Emerald About Hero */}
        <section className="bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-4">
          <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
            Established {HOSPITAL_INFO.establishedYear} &bull; Patna, Bihar
          </span>
          <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
            Guiding light of healthcare &amp; medical education
          </h1>
          <p className="text-sm text-[#BBEDDD] leading-relaxed">
            Sri Raj Trust Hospital operates under the{" "}
            {HOSPITAL_INFO.legalTrustName}, uniting multispecialty clinical care
            with accredited nursing and paramedical training in Mithapur.
          </p>
        </section>

        {/* Mobile Leadership Message */}
        <section className="px-4 py-8 flex flex-col gap-5">
          <div className="grid grid-cols-12 gap-3.5 items-start">
            <div className="col-span-5 relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-[#C0C8C4] bg-[#EFF4F2] shadow-xs">
              <Image
                src="/images/director-portrait.jpg"
                alt="Dr. N.P. Priyedershy, Director & Chief Laparoscopic Surgeon"
                fill
                loading="eager"
                sizes="42vw"
                className="object-cover object-top"
              />
            </div>
            <div className="col-span-7 flex flex-col gap-1 min-w-0">
              <span className="text-[11px] font-bold text-[#7B5800] uppercase tracking-wider">
                Leadership Message
              </span>
              <h2 className="text-lg leading-tight font-bold text-[#1A1C1B]">
                {HOSPITAL_INFO.director.name}
              </h2>
              <p className="text-xs font-medium text-[#005450]">
                Director &amp; Chief Laparoscopic Surgeon
              </p>
              <p className="mt-1 text-xs text-[#404945] leading-relaxed">
                &ldquo;For nearly four decades, our mission has been
                straightforward: bring ethical, affordable surgical and
                emergency care to families across Patna and Bihar, while
                preparing the next generation of nurses and paramedical
                technicians with real bedside experience.&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-xl bg-[#063B30] text-white flex flex-col gap-0.5 text-center">
              <span className="text-lg font-bold tabular-nums">1985</span>
              <span className="text-[11px] text-[#BBEDDD]">Trust Founded</span>
            </div>
            <div className="p-3 rounded-xl bg-[#063B30] text-white flex flex-col gap-0.5 text-center">
              <span className="text-lg font-bold tabular-nums">14+</span>
              <span className="text-[11px] text-[#BBEDDD]">Specialties</span>
            </div>
            <div className="p-3 rounded-xl bg-[#063B30] text-white flex flex-col gap-0.5 text-center">
              <span className="text-lg font-bold tabular-nums">24/7</span>
              <span className="text-[11px] text-[#BBEDDD]">Emergency</span>
            </div>
          </div>
        </section>

        {/* Mobile Three Pillars */}
        <section className="bg-[#F3F4F1] px-4 py-8 flex flex-col gap-4">
          <span className="text-xs font-bold text-[#005450] uppercase tracking-wider">
            Our Three Pillars
          </span>
          <h2 className="text-[1.375rem] leading-tight font-bold text-[#1A1C1B]">
            One integrated ecosystem in Mithapur
          </h2>

          <div className="flex flex-col gap-3">
            <Link
              href="/nursing-paramedical"
              className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-1.5"
            >
              <h3 className="text-base font-bold text-[#1A1C1B]">
                Nursing Training Institute
              </h3>
              <p className="text-xs text-[#404945] leading-relaxed">
                Established in 2013. Accredited GNM, ANM, and B.Sc. Nursing
                programs with supervised ward rotations and placement support.
              </p>
            </Link>
            <Link
              href="/nursing-paramedical"
              className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-1.5"
            >
              <h3 className="text-base font-bold text-[#1A1C1B]">
                Paramedical Institute
              </h3>
              <p className="text-xs text-[#404945] leading-relaxed">
                Established in 2013. Hands-on BMLT, BPT, BRIT, BHM, BOPT degrees
                and DMLT, DOTA, DPT, DMRT, DSI, CMD diplomas inside live
                hospital units.
              </p>
            </Link>
            <Link
              href="/specialties"
              className="p-4 rounded-xl border border-[#C0C8C4] bg-white flex flex-col gap-1.5"
            >
              <h3 className="text-base font-bold text-[#1A1C1B]">
                Sri Raj Trust Hospital
              </h3>
              <p className="text-xs text-[#404945] leading-relaxed">
                24/7 trauma care, laparoscopic surgery, maternity, neurology,
                orthopedics, and cashless insurance support.
              </p>
            </Link>
          </div>
        </section>
      </div>

      {/* Tablet & Desktop About Us Layout */}
      <div className="hidden md:block">
      {/* Hero Split: Hospital Introduction */}
      <section className="bg-[#FAF9F6] py-10 sm:py-14 border-b border-[#E5E3DC]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0 space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] text-xs font-semibold">
              Established {HOSPITAL_INFO.establishedYear} &bull; Patna, Bihar
            </span>
            <h1 className="text-[clamp(1.625rem,1.2rem+2vw,2.75rem)] font-bold text-[#004D49] leading-[1.15] break-words">
              Guiding light of healthcare{" "}
              <span className="sm:block">&amp; medical education</span>
            </h1>
            <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#005450] to-emerald-500" />
            <p className="text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] text-slate-600 leading-[1.7] max-w-xl">
              Sri Raj Trust Hospital operates under the{" "}
              <strong className="text-[#004D49]">
                {HOSPITAL_INFO.legalTrustName}
              </strong>
              , uniting multispecialty clinical care with accredited nursing
              and paramedical training in Mithapur.
            </p>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <div className="bg-white rounded-2xl p-2 border border-[#DCE6E1] shadow-md">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EFF4F2]">
                <Image
                  src="/images/hospital-building-bg.jpg"
                  alt="Sri Raj Trust Hospital Building in Mithapur, Patna"
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Leadership Message */}
      <section
        id="vision-mission"
        className="py-10 sm:py-14 bg-[#F8F7F4] border-b border-[#E5E3DC] scroll-mt-24"
      >
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <figure className="w-full max-w-[270px] rounded-2xl p-2 shadow-md border border-[#DCE6E1] bg-white">
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#EFF4F2]">
                <Image
                  src="/images/director-portrait.jpg"
                  alt="Dr. N.P. Priyedershy, Director & Chief Laparoscopic Surgeon"
                  fill
                  sizes="(max-width: 640px) 270px, 270px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="px-2.5 pt-3 pb-1.5 text-center">
                <p className="text-sm font-bold text-[#004D49]">
                  {HOSPITAL_INFO.director.name}
                </p>
                <p className="text-xs font-medium text-[#005450] mt-0.5">
                  Director &amp; Chief Laparoscopic Surgeon
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8 min-w-0 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Leadership Message
              </p>
              <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,2rem)] font-bold text-[#004D49] leading-tight">
                {HOSPITAL_INFO.director.name}
              </h2>
              <p className="text-sm font-semibold text-[#005450]">
                Director &amp; Chief Laparoscopic Surgeon
              </p>
            </div>

            <p className="text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] text-slate-600 leading-[1.7] max-w-2xl">
              For nearly four decades, our mission has been straightforward:
              bring ethical, affordable surgical and emergency care to families
              across Patna and Bihar, while preparing the next generation of
              nurses and paramedical technicians with real bedside experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 items-stretch">
              {[
                { value: "1985", label: "Trust Founded" },
                { value: "14+", label: "Clinical Specialties" },
                { value: "24/7", label: "Emergency & Lab" },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="min-w-0 bg-white border border-[#DCE6E1] rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col justify-center text-center"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-[#004D49] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Three Pillars Dark Forest Section */}
      <section
        id="why-choose-us"
        className="bg-[#004D49] text-white py-12 sm:py-16 scroll-mt-24"
      >
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-widest text-teal-300">
              Our Three Pillars
            </p>
            <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,2rem)] font-bold mt-1 leading-tight">
              One integrated ecosystem in Mithapur
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <Link
              href="/specialties"
              className="min-w-0 min-h-[44px] bg-[#005450]/65 hover:bg-[#005450] border border-teal-700/50 rounded-xl p-6 space-y-3 text-center flex flex-col items-center hover:-translate-y-1 transition-all duration-200"
            >
              <Building2 className="w-6 h-6 text-teal-300 shrink-0" />
              <h3 className="text-lg font-bold">Sri Raj Trust Hospital</h3>
              <p className="text-sm text-teal-100 leading-relaxed">
                24/7 trauma care, laparoscopic surgery, maternity, neurology,
                orthopedics, and cashless insurance support.
              </p>
            </Link>

            <Link
              href="/nursing-paramedical"
              className="min-w-0 min-h-[44px] bg-[#005450]/65 hover:bg-[#005450] border border-teal-700/50 rounded-xl p-6 space-y-3 text-center flex flex-col items-center hover:-translate-y-1 transition-all duration-200"
            >
              <GraduationCap className="w-6 h-6 text-teal-300 shrink-0" />
              <h3 className="text-lg font-bold">Nursing Training Institute</h3>
              <p className="text-sm text-teal-100 leading-relaxed">
                Established in 2013. Accredited GNM, ANM, and B.Sc. Nursing
                programs with supervised ward rotations and placement support.
              </p>
            </Link>

            <Link
              href="/nursing-paramedical"
              className="min-w-0 min-h-[44px] bg-[#005450]/65 hover:bg-[#005450] border border-teal-700/50 rounded-xl p-6 space-y-3 text-center flex flex-col items-center hover:-translate-y-1 transition-all duration-200"
            >
              <Microscope className="w-6 h-6 text-teal-300 shrink-0" />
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
      </div>
    </>
  );
}
