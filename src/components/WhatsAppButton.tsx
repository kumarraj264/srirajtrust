"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, PhoneCall } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const message = encodeURIComponent(
    "Hello Sri Raj Trust Hospital, I would like to inquire about an appointment / medical service."
  );
  const href = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${message}`;

  return (
    <>
      {/* Mobile-only Slim Docked Bottom Emergency & WhatsApp Bar */}
      <div
        role="region"
        aria-label="Quick Emergency & WhatsApp Actions"
        className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-[#E5E3DC] shadow-[0_-4px_12px_rgba(0,0,0,0.06)] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] min-h-[60px] flex items-center gap-2.5"
      >
        <a
          href={HOSPITAL_INFO.phones[0].href}
          aria-label="Call 24/7 Emergency & Ambulance"
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap"
        >
          <PhoneCall className="w-4 h-4 shrink-0" />
          <span>24/7 Emergency</span>
        </a>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Sri Raj Trust Hospital on WhatsApp"
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#FFC776] shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop & Tablet Floating WhatsApp Helpdesk */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sri Raj Trust Hospital on WhatsApp"
        className="hidden sm:inline-flex fixed bottom-4 right-4 z-40 min-h-[44px] items-center gap-2 bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl border border-white/20 transition-all"
      >
        <MessageCircle className="w-5 h-5 text-[#FFC776]" />
        <span className="text-sm">WhatsApp Helpdesk</span>
      </a>
    </>
  );
}
