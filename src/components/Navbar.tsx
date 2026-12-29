"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, ChevronDown, Languages } from "lucide-react";
import { HospitalLogo } from "./HospitalLogo";
import { useLanguage } from "./LanguageContext";
import { HOSPITAL_INFO } from "@/data/hospital";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const isHi = lang === "hi";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const whatsappHref = `https://wa.me/${
    HOSPITAL_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    "Hello Sri Raj Trust Hospital, I would like to inquire about an appointment."
  )}`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_0_8px_rgba(0,0,0,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          <Link
            href="/"
            onClick={closeAll}
            aria-label="Sri Raj Trust Hospital Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] rounded-lg shrink-0"
          >
            <HospitalLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 shrink-0"
          >
            <Link
              href="/"
              className={`whitespace-nowrap text-sm font-semibold py-2 border-b-2 transition-colors ${
                isActive("/")
                  ? "text-[#005450] border-[#005450]"
                  : "text-[#004D49] border-transparent hover:text-[#005450]"
              }`}
            >
              {isHi ? "होम" : "Home"}
            </Link>

            <div
              className="relative shrink-0"
              onMouseEnter={() => setOpenDropdown("care")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/specialties"
                className={`whitespace-nowrap inline-flex items-center gap-1 text-sm font-semibold py-2 border-b-2 transition-colors ${
                  isActive("/specialties") || isActive("/doctors")
                    ? "text-[#005450] border-[#005450]"
                    : "text-[#004D49] border-transparent hover:text-[#005450]"
                }`}
              >
                <span>
                  {isHi ? "विशेषज्ञता और डॉक्टर" : "Specialties & Doctors"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              </Link>
              {openDropdown === "care" && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white rounded-2xl shadow-lg border border-[#E5E3DC] py-2">
                    <Link
                      href="/specialties"
                      onClick={closeAll}
                      className="block px-4 py-2.5 text-sm text-[#004D49] hover:bg-[#F8F7F4] hover:text-[#005450] font-medium"
                    >
                      Medical Specialties (14)
                    </Link>
                    <Link
                      href="/doctors"
                      onClick={closeAll}
                      className="block px-4 py-2.5 text-sm text-[#004D49] hover:bg-[#F8F7F4] hover:text-[#005450] font-medium"
                    >
                      Doctors Directory
                    </Link>
                    <Link
                      href="/health-insurance-policy"
                      onClick={closeAll}
                      className="block px-4 py-2.5 text-sm text-[#004D49] hover:bg-[#F8F7F4] hover:text-[#005450] font-medium"
                    >
                      Health Insurance Policy
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/nursing-paramedical"
              className={`whitespace-nowrap text-sm font-semibold py-2 border-b-2 transition-colors ${
                isActive("/nursing-paramedical")
                  ? "text-[#005450] border-[#005450]"
                  : "text-[#004D49] border-transparent hover:text-[#005450]"
              }`}
            >
              {isHi ? "नर्सिंग व पैरामेडिकल" : "Nursing & Paramedical"}
            </Link>

            <Link
              href="/about-us"
              className={`whitespace-nowrap text-sm font-semibold py-2 border-b-2 transition-colors ${
                isActive("/about-us")
                  ? "text-[#005450] border-[#005450]"
                  : "text-[#004D49] border-transparent hover:text-[#005450]"
              }`}
            >
              {isHi ? "हमारे बारे में" : "About Us"}
            </Link>

            <Link
              href="/gallery"
              className={`whitespace-nowrap text-sm font-semibold py-2 border-b-2 transition-colors ${
                isActive("/gallery")
                  ? "text-[#005450] border-[#005450]"
                  : "text-[#004D49] border-transparent hover:text-[#005450]"
              }`}
            >
              {isHi ? "गैलरी" : "Gallery"}
            </Link>
          </nav>

          {/* Right Action Pills + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle English or Hindi"
              className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 rounded-full border border-[#E5E3DC] bg-[#F8F7F4] hover:bg-[#EFF4F2] text-[#004D49] text-xs font-bold transition-colors"
            >
              <Languages className="w-3.5 h-3.5 text-[#005450]" />
              <span>{isHi ? "EN" : "हिं"}</span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-full border border-[#005450]/25 bg-[#EFF4F2] hover:bg-[#E2ECE8] text-[#004D49] text-xs sm:text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#005450] shrink-0" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/book-appointment"
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap bg-[#005450] hover:bg-[#003D3A] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              {isHi ? "अपॉइंटमेंट बुक करें" : "Book Appointment"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-full text-[#004D49] bg-[#F8F7F4] hover:bg-[#EFF4F2] border border-[#E5E3DC] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E3DC] shadow-xl">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 space-y-1"
          >
            {[
              { label: "Home", href: "/" },
              { label: "Specialties & Doctors", href: "/specialties" },
              { label: "Doctors Directory", href: "/doctors" },
              { label: "Nursing & Paramedical", href: "/nursing-paramedical" },
              { label: "About Us", href: "/about-us" },
              { label: "Gallery", href: "/gallery" },
              { label: "Health Insurance Policy", href: "/health-insurance-policy" },
              { label: "Careers", href: "/career" },
              { label: "Contact Us", href: "/contact-us" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive(item.href)
                    ? "bg-[#EFF4F2] text-[#005450]"
                    : "text-[#004D49] hover:bg-[#F8F7F4]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 grid grid-cols-2 gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeAll}
                className="inline-flex items-center justify-center gap-1.5 border border-[#005450]/25 bg-[#EFF4F2] text-[#004D49] font-semibold px-3 py-2.5 rounded-full text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/book-appointment"
                onClick={closeAll}
                className="inline-flex items-center justify-center bg-[#005450] text-white font-semibold px-3 py-2.5 rounded-full text-sm"
              >
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
