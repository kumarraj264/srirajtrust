"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SPECIALTIES } from "@/data/specialties";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_INFO } from "@/data/hospital";
import { useLanguage } from "./LanguageContext";

interface AppointmentFormProps {
  initialSpecialty?: string;
  initialDoctor?: string;
}

export function AppointmentForm({
  initialSpecialty = "General Surgery",
  initialDoctor = "",
}: AppointmentFormProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const normalizedInitialSpecialty = initialSpecialty.trim();
  const hasCustomInitialSpecialty =
    normalizedInitialSpecialty.length > 0 &&
    !SPECIALTIES.some((s) => s.name === normalizedInitialSpecialty);
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialty, setSpecialty] = useState(
    normalizedInitialSpecialty || SPECIALTIES[0].name
  );
  const [doctor, setDoctor] = useState(initialDoctor);
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Morning (09:00 – 13:30)");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          specialty,
          doctor,
          preferredDate,
          timeSlot,
          notes,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to submit appointment request.");
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setMessage(
        data.message ||
          "Your appointment request has been received. Our OPD desk will confirm your slot shortly."
      );
      setPatientName("");
      setPhone("");
      setEmail("");
      setNotes("");
    } catch {
      setStatus("error");
      setMessage("Network error occurred. Please try again or call us directly.");
    }
  };

  const buildWhatsAppLink = () => {
    const text = [
      "Hello Sri Raj Trust Hospital, I would like to book an OPD appointment:",
      `• Patient Name: ${patientName || "Not specified"}`,
      `• Mobile: ${phone || "Not specified"}`,
      `• Specialty: ${specialty}`,
      doctor ? `• Preferred Doctor: ${doctor}` : null,
      preferredDate ? `• Preferred Date: ${preferredDate}` : null,
      `• Session: ${timeSlot}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E3DC] shadow-xs p-5 sm:p-8 min-w-0 w-full max-w-full">
      <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,1.875rem)] font-bold text-[#004D49]">
        {isHi ? "OPD अपॉइंटमेंट बुक करें" : "Schedule an OPD Visit"}
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        {isHi
          ? "हमारे विशेषज्ञ डॉक्टरों से परामर्श के लिए नीचे विवरण भरें या WhatsApp से तुरंत बुक करें।"
          : "Reserve a same-day or upcoming consultation slot with our specialist doctors."}
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold">Appointment Request Received</p>
            <p className="mt-1">{message}</p>
            {referenceId && (
              <p className="mt-1 font-mono text-xs text-emerald-800">
                Reference ID: {referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="text-sm">{message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="min-w-0">
            <label
              htmlFor="patientName"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              {isHi ? "मरीज़ का पूरा नाम" : "Patient Full Name"}{" "}
              <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="patientName"
              name="patientName"
              type="text"
              required
              autoComplete="name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Lokesh Paswan"
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="phone"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              {isHi ? "मोबाइल नंबर" : "Mobile Number"}{" "}
              <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <div className="relative min-w-0">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                pattern="[0-9+\-\s]{10,15}"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 91555 XXXXX"
                className="w-full min-w-0 max-w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="min-w-0">
            <label
              htmlFor="specialty"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              {isHi ? "विभाग चुनें" : "Specialty Department"}{" "}
              <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="specialty"
              required
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
            >
              {hasCustomInitialSpecialty && (
                <option value={normalizedInitialSpecialty}>
                  {normalizedInitialSpecialty}
                </option>
              )}
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="preferredDate"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              {isHi ? "पसंदीदा तारीख" : "Preferred Visit Date"}{" "}
              <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="preferredDate"
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="min-w-0">
            <label
              htmlFor="doctor"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              Preferred Doctor (Optional)
            </label>
            <select
              id="doctor"
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
            >
              <option value="">Any Available Consultant</option>
              {DOCTORS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} ({d.department})
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="email"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              Email Address (Optional)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>
        </div>

        {/* Preferred OPD Session Radio Cards */}
        <div className="min-w-0">
          <span className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-2">
            Preferred OPD Session
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Morning (09:00 – 13:30)",
              "Evening (16:00 – 19:30)",
            ].map((slot) => {
              const selected = timeSlot === slot;
              return (
                <label
                  key={slot}
                  className={`flex items-center gap-3 min-h-[44px] min-w-0 px-4 py-3 rounded-xl border cursor-pointer text-base sm:text-sm font-medium transition-colors ${
                    selected
                      ? "bg-[#EFF4F2]/70 border-[#005450] text-[#004D49]"
                      : "bg-white border-[#E5E3DC] text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="timeSlot"
                    value={slot}
                    checked={selected}
                    onChange={() => setTimeSlot(slot)}
                    className="w-4 h-4 shrink-0 accent-[#005450]"
                  />
                  <span className="min-w-0 break-words">{slot}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-full transition-colors text-base sm:text-sm"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>{isHi ? "सबमिट हो रहा है..." : "Confirming..."}</span>
              </>
            ) : (
              <span>
                {isHi ? "OPD अपॉइंटमेंट कन्फर्म करें" : "Confirm OPD Appointment"}
              </span>
            )}
          </button>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold px-5 py-3 rounded-full transition-colors text-base sm:text-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{isHi ? "WhatsApp से बुक करें" : "Book via WhatsApp"}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
