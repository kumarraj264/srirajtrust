import React from "react";
import Link from "next/link";
import { HOSPITAL_INFO } from "@/data/hospital";
import { HospitalLogo } from "./HospitalLogo";

export function Footer() {
  return (
    <footer className="bg-[#005450] text-white pb-24 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 */}
          <div className="space-y-4 min-w-0">
            <HospitalLogo variant="light" />
            <p className="text-xs leading-relaxed text-[#B8DDD3]">
              {HOSPITAL_INFO.legalTrustName} &bull; Hospital Est.{" "}
              {HOSPITAL_INFO.establishedYear} &bull; Institutes Est.{" "}
              {HOSPITAL_INFO.instituteEstablishedYear}.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2">
              {HOSPITAL_INFO.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-xs font-semibold px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-2 min-w-0">
            <h3 className="text-sm font-bold text-white font-sans">
              Hospital Care
            </h3>
            <ul className="space-y-0 text-xs text-[#CBE6DF]">
              <li>
                <Link
                  href="/specialties"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Medical Specialties (14)
                </Link>
              </li>
              <li>
                <Link
                  href="/doctors"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Doctors Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/health-insurance-policy"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Health Insurance Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-2 min-w-0">
            <h3 className="text-sm font-bold text-white font-sans">
              Institutes &amp; Portal
            </h3>
            <ul className="space-y-0 text-xs text-[#CBE6DF]">
              <li>
                <Link
                  href="/nursing-paramedical"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Nursing &amp; Paramedical Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Photo, Video &amp; News Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/career"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white font-semibold transition-colors"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-2 min-w-0">
            <h3 className="text-sm font-bold text-white font-sans">
              Contact Mithapur
            </h3>
            <div className="space-y-1 text-xs text-[#CBE6DF] min-w-0">
              <p className="leading-relaxed min-w-0 break-words">
                {HOSPITAL_INFO.address.full}
              </p>
              <p className="flex flex-wrap items-center gap-x-2">
                <a
                  href={HOSPITAL_INFO.phones[0].href}
                  className="inline-flex items-center min-h-[44px] py-1 font-bold text-white hover:underline whitespace-nowrap"
                >
                  {HOSPITAL_INFO.phones[0].display}
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={HOSPITAL_INFO.phones[1].href}
                  className="inline-flex items-center min-h-[44px] py-1 font-semibold text-white hover:underline whitespace-nowrap"
                >
                  {HOSPITAL_INFO.phones[1].display}
                </a>
              </p>
              <p className="min-w-0">
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-white min-w-0 break-words"
                >
                  {HOSPITAL_INFO.email}
                </a>
              </p>
              <p>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center min-h-[44px] py-1 font-semibold text-[#FFC776] hover:underline"
                >
                  Directions &amp; Contact Form &rsaquo;
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CD0C3]">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} {HOSPITAL_INFO.name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center min-h-[44px] py-1.5 hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
