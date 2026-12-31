"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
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
  );
}
