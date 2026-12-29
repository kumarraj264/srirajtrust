"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export function CareerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [position, setPosition] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resume) {
      setStatus("error");
      setMessage("Please attach your resume (PDF, DOC, or DOCX).");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("address", address);
      formData.append("position", position);
      formData.append("website", website);
      formData.append("resume", resume);

      const res = await fetch("/api/career", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Failed to submit application.");
        return;
      }

      setStatus("success");
      setMessage(
        data.message ||
          "Thank you for applying. Our HR team will review your resume and contact you if shortlisted."
      );
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
      setPosition("");
      setResume(null);
    } catch {
      setStatus("error");
      setMessage("Network error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E3DC] shadow-sm p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-[#004D49]">
        Submit Your Application
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Please fill out the form below and attach your updated resume (PDF, DOC,
        or DOCX, max 5MB).
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-sm">{message}</p>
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
          <div>
            <label
              htmlFor="career-name"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="career-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>

          <div>
            <label
              htmlFor="career-email"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="career-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="career-phone"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="career-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              pattern="[0-9+\-\s]{10,15}"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>

          <div>
            <label
              htmlFor="career-position"
              className="block text-sm font-semibold text-[#004D49] mb-1.5"
            >
              Post Applying For <span className="text-red-600">*</span>
            </label>
            <input
              id="career-position"
              type="text"
              required
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="e.g., Staff Nurse, Duty Medical Officer, Lab Technician"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="career-address"
            className="block text-sm font-semibold text-[#004D49] mb-1.5"
          >
            Street Address <span className="text-red-600">*</span>
          </label>
          <input
            id="career-address"
            name="address"
            type="text"
            required
            autoComplete="street-address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="City, District, State"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
          />
        </div>

        <div>
          <label
            htmlFor="career-resume"
            className="block text-sm font-semibold text-[#004D49] mb-1.5"
          >
            Upload Resume (PDF, DOC, DOCX — Max 5MB){" "}
            <span className="text-red-600">*</span>
          </label>
          <div className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-slate-300 bg-slate-50">
            <Upload className="w-5 h-5 text-[#005450] shrink-0" />
            <input
              id="career-resume"
              type="file"
              required
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => setResume(e.target.files?.[0] || null)}
              className="text-sm text-slate-700 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#005450] file:text-white hover:file:bg-[#003D3A]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 text-white font-bold px-6 py-3.5 rounded-xl transition-colors text-sm sm:text-base"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending Application...</span>
            </>
          ) : (
            <>
              <Briefcase className="w-5 h-5" />
              <span>Send Application</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
