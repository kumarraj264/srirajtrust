"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Languages,
  Home,
  Stethoscope,
  UserRound,
  GraduationCap,
  Info,
  Images,
  Briefcase,
} from "lucide-react";
import { HospitalLogo } from "./HospitalLogo";
import { useLanguage } from "./LanguageContext";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const isHi = lang === "hi";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeAll = () => {
    setMobileOpen(false);
  };

  const navItems: NavItem[] = [
    { name: isHi ? "होम" : "Home", url: "/", icon: Home },
    {
      name: isHi ? "विशेषज्ञता" : "Specialties",
      url: "/specialties",
      icon: Stethoscope,
    },
    { name: isHi ? "डॉक्टर्स" : "Doctors", url: "/doctors", icon: UserRound },
    {
      name: isHi ? "नर्सिंग" : "Nursing",
      url: "/nursing-paramedical",
      icon: GraduationCap,
    },
    { name: isHi ? "हमारे बारे में" : "About", url: "/about-us", icon: Info },
    { name: isHi ? "गैलरी" : "Gallery", url: "/gallery", icon: Images },
    { name: isHi ? "करियर" : "Careers", url: "/career", icon: Briefcase },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_0_8px_rgba(0,0,0,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-3">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center shrink-0"
          >
            <HospitalLogo />
          </Link>

          {/* Desktop Tubelight Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center"
          >
            <NavBar items={navItems} inline />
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
              {
                label: "Health Insurance Policy",
                href: "/health-insurance-policy",
              },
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

            <div className="pt-3">
              <Link
                href="/book-appointment"
                onClick={closeAll}
                className="w-full inline-flex items-center justify-center bg-[#005450] text-white font-semibold px-3 py-2.5 rounded-full text-sm"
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
