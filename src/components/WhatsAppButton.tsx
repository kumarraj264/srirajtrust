import React from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Sri Raj Trust Hospital, I would like to inquire about an appointment / medical service."
  );
  const href = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
      {/* Mobile-only 24/7 Emergency Call Quick Action */}
      <a
        href={HOSPITAL_INFO.phones[0].href}
        aria-label="Call 24/7 Emergency & Ambulance"
        className="sm:hidden inline-flex items-center gap-1.5 bg-[#DC2626] hover:bg-red-700 text-white font-bold px-4 py-3 rounded-full shadow-lg border border-white/20 text-xs"
      >
        <PhoneCall className="w-4 h-4" />
        <span>24/7 Emergency</span>
      </a>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sri Raj Trust Hospital on WhatsApp"
        className="inline-flex items-center gap-2 bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-4 sm:px-5 py-3 rounded-full shadow-lg hover:shadow-xl border border-white/20 transition-all"
      >
        <MessageCircle className="w-5 h-5 text-[#FFC776]" />
        <span className="hidden sm:inline text-sm">WhatsApp Helpdesk</span>
      </a>
    </div>
  );
}
