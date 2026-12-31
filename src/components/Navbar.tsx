"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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
  Phone,
  PhoneCall,
} from "lucide-react";
import { HospitalLogo } from "./HospitalLogo";
import { useLanguage } from "./LanguageContext";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";
import { HOSPITAL_INFO } from "@/data/hospital";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const isHi = lang === "hi";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerMaxHeight, setDrawerMaxHeight] = useState<number | null>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeAll = () => {
    setMobileOpen(false);
  };

  const updateDrawerMaxHeight = useCallback(() => {
    const barEl = headerBarRef.current;
    if (!barEl) return;
    const rect = barEl.getBoundingClientRect();
    const bottomReserve = window.innerWidth < 640 ? 64 : 8;
    const available = Math.max(
      180,
      Math.floor(window.innerHeight - Math.ceil(rect.bottom) - bottomReserve)
    );
    setDrawerMaxHeight(available);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      updateDrawerMaxHeight();

      const frame = requestAnimationFrame(() => {
        const firstInteractive =
          drawerRef.current?.querySelector<HTMLElement>("a, button");
        firstInteractive?.focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          restoreFocusRef.current = true;
          setMobileOpen(false);
        }
      };

      const handleViewportChange = () => {
        updateDrawerMaxHeight();
      };

      document.addEventListener("keydown", handleKeyDown);
      window.addEventListener("resize", handleViewportChange, { passive: true });
      window.addEventListener("scroll", handleViewportChange, { passive: true });
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("resize", handleViewportChange);
        window.removeEventListener("scroll", handleViewportChange);
      };
    } else {
      setDrawerMaxHeight(null);
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
    }
  }, [mobileOpen, updateDrawerMaxHeight]);

  const navItems: NavItem[] = [
    { name: isHi ? "होम" : "Home", url: "/", icon: Home },
    {
      name: isHi ? "विशेषज्ञता" : "Specialties",
      url: "/specialties",
      icon: Stethoscope,
    },
    { name: isHi ? "डॉक्टर्स" : "Doctors", url: "/doctors", icon: UserRound },
    {
      name: isHi ? "संस्थान" : "Institution",
      url: "/nursing-paramedical",
      icon: GraduationCap,
    },
    { name: isHi ? "हमारे बारे में" : "About", url: "/about-us", icon: Info },
    { name: isHi ? "गैलरी" : "Gallery", url: "/gallery", icon: Images },
    { name: isHi ? "करियर" : "Careers", url: "/career", icon: Briefcase },
    { name: isHi ? "संपर्क" : "Contact", url: "/contact-us", icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_0_8px_rgba(0,0,0,0.12)]">
      <div
        ref={headerBarRef}
        className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"
      >
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3 min-w-0">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="inline-flex items-center min-h-[44px] min-w-0 shrink"
          >
            <HospitalLogo />
          </Link>

          {/* Desktop Tubelight Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center min-w-0"
          >
            <NavBar items={navItems} inline />
          </nav>

          {/* Right Action Pills + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle English or Hindi"
              className="inline-flex items-center justify-center gap-1 whitespace-nowrap min-h-[44px] min-w-[44px] px-2.5 sm:px-3 py-2 rounded-lg border border-[#E5E3DC] bg-[#F8F7F4] hover:bg-[#EFF4F2] text-[#004D49] text-xs font-bold transition-colors"
            >
              <Languages className="w-3.5 h-3.5 text-[#005450] shrink-0" />
              <span>{isHi ? "EN" : "हिं"}</span>
            </button>

            <Link
              href="/book-appointment"
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white text-xs sm:text-sm font-semibold px-4 lg:px-5 py-2.5 rounded-full transition-colors"
            >
              {isHi ? "अपॉइंटमेंट बुक करें" : "Book Appointment"}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="xl:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2.5 rounded-lg text-[#004D49] bg-[#F8F7F4] hover:bg-[#EFF4F2] border border-[#E5E3DC] transition-colors"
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
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          style={
            drawerMaxHeight !== null
              ? { maxHeight: `${drawerMaxHeight}px` }
              : undefined
          }
          className="xl:hidden bg-white border-t border-[#E5E3DC] shadow-xl max-h-[calc(100dvh-8rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 space-y-1"
          >
            {navItems.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                onClick={closeAll}
                className={`flex items-center min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(item.url)
                    ? "bg-[#EFF4F2] text-[#005450]"
                    : "text-[#004D49] hover:bg-[#F8F7F4]"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="pt-3 space-y-2.5">
              <Link
                href="/book-appointment"
                onClick={closeAll}
                className="w-full min-h-[44px] inline-flex items-center justify-center bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-4 py-2.5 rounded-full text-sm transition-colors"
              >
                {isHi ? "अपॉइंटमेंट बुक करें" : "Book Appointment"}
              </Link>
              <a
                href={HOSPITAL_INFO.phones[0].href}
                onClick={closeAll}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-full text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>
                  {isHi
                    ? `24/7 आपातकालीन: ${HOSPITAL_INFO.phones[0].display}`
                    : `24/7 Emergency: ${HOSPITAL_INFO.phones[0].display}`}
                </span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
