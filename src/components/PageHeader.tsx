import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbLabel: string;
  mobileEyebrow?: string;
  mobileTitle?: string;
  mobileDescription?: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbLabel,
  mobileEyebrow,
  mobileTitle,
  mobileDescription,
}: PageHeaderProps) {
  return (
    <>
      {mobileEyebrow && (
        <section className="md:hidden bg-[#063B30] text-white px-4 pt-6 pb-8 flex flex-col gap-3">
          <span className="text-xs font-medium text-[#BBEDDD] uppercase tracking-wider">
            {mobileEyebrow}
          </span>
          <h1 className="text-[1.875rem] leading-[1.2] font-bold tracking-tight text-white">
            {mobileTitle || title}
          </h1>
          {(mobileDescription || description) && (
            <p className="text-sm text-[#BBEDDD] leading-relaxed">
              {mobileDescription || description}
            </p>
          )}
        </section>
      )}

      <section
        className={`${
          mobileEyebrow ? "hidden md:block " : ""
        }bg-[#F8F7F4] border-b border-[#E5E3DC] text-[#004D49] py-7 sm:py-9`}
      >
        <ScrollReveal y={18} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#005450]/75 mb-4 font-medium min-w-0"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[36px] py-1 hover:text-[#005450] transition-colors shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[#004D49] font-semibold min-w-0 break-words">
              {breadcrumbLabel}
            </span>
          </nav>

          <h1 className="text-fluid-h1 font-semibold tracking-tight text-[#004D49] min-w-0 break-words">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-2xl text-fluid-lead text-[#004D49]/80 min-w-0 break-words">
              {description}
            </p>
          )}
        </ScrollReveal>
      </section>
    </>
  );
}
