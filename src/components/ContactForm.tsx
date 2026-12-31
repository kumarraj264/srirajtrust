"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const CONTACT_REASONS = [
  "General Inquiry",
  "Nursing & Paramedical Admission",
  "Appointment",
  "Feedback",
  "Insurance Desk",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [messageText, setMessageText] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    message?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = messageText.trim();

    const nextErrors: {
      name?: string;
      phone?: string;
      email?: string;
      message?: string;
    } = {};

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (!trimmedPhone || phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = "Please enter a valid 10 to 15 digit phone number.";
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 5) {
      nextErrors.message = "Please enter your message (at least 5 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedback(
        Object.values(nextErrors)[0] ||
          "Please review the highlighted fields before sending."
      );
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFeedback("");

    const formattedMessage = reason
      ? `[Reason: ${reason}]\n${trimmedMessage}`
      : trimmedMessage;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          message: formattedMessage,
          website,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setStatus("error");
        setFeedback(data?.error || "Unable to send your message.");
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Thank you for reaching out. Our reception desk will respond shortly."
      );
      setName("");
      setPhone("");
      setEmail("");
      setReason("");
      setMessageText("");
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E3DC] shadow-xs p-5 sm:p-8 min-w-0 w-full max-w-full">
      <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,1.625rem)] font-bold text-[#004D49]">
        Send Us a Message
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Please fill out the form below for general inquiries, appointments,
        feedback, or insurance desk questions.
      </p>

      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-sm">{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="text-sm">{feedback}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              placeholder="Your full name"
              className={`w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-[16px] sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#005450] focus:border-[#005450] ${
                fieldErrors.name
                  ? "border-red-400 bg-red-50/30"
                  : "border-slate-300"
              }`}
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Phone Number <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              pattern="[0-9+\-\s]{10,15}"
              aria-invalid={Boolean(fieldErrors.phone)}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (fieldErrors.phone) {
                  setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
              placeholder="10-digit mobile number"
              className={`w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-[16px] sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#005450] focus:border-[#005450] ${
                fieldErrors.phone
                  ? "border-red-400 bg-red-50/30"
                  : "border-slate-300"
              }`}
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Email <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder="you@example.com"
              className={`w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-[16px] sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#005450] focus:border-[#005450] ${
                fieldErrors.email
                  ? "border-red-400 bg-red-50/30"
                  : "border-slate-300"
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor="contact-reason"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Reason for Contact{" "}
              <span className="text-xs font-normal text-slate-500">
                (Optional)
              </span>
            </label>
            <select
              id="contact-reason"
              name="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-[16px] sm:text-sm text-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-[#005450] focus:border-[#005450]"
            >
              <option value="">Select a reason</option>
              {CONTACT_REASONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#004D49] mb-1.5"
          >
            Your Message <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            aria-invalid={Boolean(fieldErrors.message)}
            value={messageText}
            onChange={(e) => {
              setMessageText(e.target.value);
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            placeholder="How can we help you?"
            className={`w-full min-w-0 max-w-full min-h-[112px] px-4 py-3 rounded-xl border text-[16px] sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#005450] focus:border-[#005450] ${
              fieldErrors.message
                ? "border-red-400 bg-red-50/30"
                : "border-slate-300"
            }`}
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
          )}
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-7 py-3 rounded-full transition-colors text-base sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] focus-visible:ring-offset-2"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5 shrink-0" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
