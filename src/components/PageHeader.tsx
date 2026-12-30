import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbLabel: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="bg-[#F8F7F4] border-b border-[#E5E3DC] text-[#004D49] py-7 sm:py-9">
      <ScrollReveal y={18} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-[#005450]/75 mb-4 font-medium"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-[#005450] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#004D49] font-semibold">{breadcrumbLabel}</span>
        </nav>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#004D49]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#004D49]/80 leading-relaxed">
            {description}
          </p>
        )}
      </ScrollReveal>
    </section>
  );
}
