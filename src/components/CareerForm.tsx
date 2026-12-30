"use client";

import React, { useRef, useState } from "react";
import {
  Briefcase,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  X,
  Stethoscope,
  HeartHandshake,
  FlaskConical,
  ArrowUpRight,
} from "lucide-react";

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;

const HIRING_DEPARTMENTS = [
  {
    title: "Medical Officers & Consultants",
    description: "Emergency Duty Doctors (MBBS) & Visiting Specialists",
    icon: Stethoscope,
  },
  {
    title: "Nursing & Ward Care",
    description: "GNM / B.Sc. Nursing, ICU & OT Staff Nurses",
    icon: HeartHandshake,
  },
  {
    title: "Paramedical & Diagnostics",
    description: "Lab Technicians, X-Ray / OT Technicians, Pharmacists",
    icon: FlaskConical,
  },
] as const;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

interface CareerFormProps {
  position?: string;
  onPositionChange?: (value: string) => void;
  positionInputRef?: React.RefObject<HTMLInputElement | null>;
}

export function CareerForm({
  position: controlledPosition,
  onPositionChange,
  positionInputRef,
}: CareerFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [internalPosition, setInternalPosition] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const position =
    controlledPosition !== undefined ? controlledPosition : internalPosition;

  const setPosition = (value: string) => {
    if (onPositionChange) {
      onPositionChange(value);
    } else {
      setInternalPosition(value);
    }
  };

  const handleFileChange = (file: File | null) => {
    if (!file) {
      setResume(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasValidExtension = ALLOWED_RESUME_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    if (!hasValidExtension) {
      setResume(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setStatus("error");
      setMessage("Only PDF, DOC, and DOCX resume files are accepted.");
      return;
    }

    if (file.size === 0) {
      setResume(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setStatus("error");
      setMessage("Selected resume file is empty. Please choose a valid file.");
      return;
    }

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      setResume(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setStatus("error");
      setMessage("Resume file must be 5MB or smaller.");
      return;
    }

    setResume(file);
    if (status === "error" || status === "success") {
      setStatus("idle");
      setMessage("");
    }
  };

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

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setStatus("error");
        setMessage(
          res.status === 413
            ? "Resume file is too large. Please upload a file smaller than 5MB."
            : data?.error || "Failed to submit application."
        );
        return;
      }

      setStatus("success");
      setMessage(
        data?.message ||
          "Thank you for applying. Our HR team will review your resume and contact you if shortlisted."
      );
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
      setPosition("");
      setResume(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      setStatus("error");
      setMessage("Network error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E3DC] shadow-xs p-6 sm:p-8">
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
              ref={positionInputRef}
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

          <div
            role="button"
            tabIndex={0}
            aria-label="Upload Resume Dropzone"
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const droppedFile = e.dataTransfer.files?.[0] || null;
              if (droppedFile) {
                handleFileChange(droppedFile);
              }
            }}
            className={`rounded-xl border-2 border-dashed p-5 text-center cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#005450] ${
              isDragging
                ? "border-[#005450] bg-[#EFF4F2]"
                : resume
                ? "border-[#005450]/50 bg-[#EFF4F2]/50"
                : "border-[#E5E3DC] bg-[#F8F7F4] hover:border-[#005450]/50 hover:bg-[#EFF4F2]/40"
            }`}
          >
            <input
              ref={fileInputRef}
              id="career-resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) =>
                handleFileChange(e.target.files?.[0] || null)
              }
              className="sr-only"
            />

            {resume ? (
              <div className="flex items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#005450] text-white flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#004D49] truncate">
                      {resume.name}
                    </p>
                    <p className="text-xs text-slate-600">
                      {formatFileSize(resume.size)} — Click or drop to replace
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFileChange(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  aria-label="Remove selected resume"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E5E3DC] bg-white hover:bg-red-50 hover:border-red-200 text-xs font-semibold text-slate-700 hover:text-red-700 transition-colors shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 py-1">
                <div className="w-10 h-10 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#004D49]">
                    Drag &amp; drop your resume here, or{" "}
                    <span className="text-[#005450] underline underline-offset-2">
                      browse file
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Accepted formats: PDF, DOC, DOCX (Max 5MB)
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 text-white font-bold px-7 py-3.5 rounded-full transition-colors text-sm sm:text-base"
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

export function CareerSection() {
  const [selectedPosition, setSelectedPosition] = useState("");
  const positionInputRef = useRef<HTMLInputElement>(null);

  const handleSelectDepartment = (departmentTitle: string) => {
    setSelectedPosition(departmentTitle);
    const inputEl = positionInputRef.current;
    if (inputEl) {
      inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      inputEl.focus({ preventScroll: true });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8">
        <CareerForm
          position={selectedPosition}
          onPositionChange={setSelectedPosition}
          positionInputRef={positionInputRef}
        />
      </div>

      <aside className="lg:col-span-4 space-y-5">
        <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-4 shadow-xs">
          <div>
            <h3 className="text-lg font-bold text-[#004D49]">
              Departments Frequently Hiring
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Click any department to pre-fill &ldquo;Post Applying For&rdquo; in
              the form.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            {HIRING_DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              const isSelected = selectedPosition === dept.title;
              return (
                <button
                  key={dept.title}
                  type="button"
                  onClick={() => handleSelectDepartment(dept.title)}
                  aria-pressed={isSelected}
                  className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#005450] bg-[#EFF4F2] ring-1 ring-[#005450]/25"
                      : "border-[#E5E3DC] bg-[#F8F7F4] hover:bg-[#EFF4F2]/70 hover:border-[#005450]/40"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-[#005450] text-white"
                        : "bg-white text-[#005450] border border-[#E5E3DC]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-[#004D49]">
                        {dept.title}
                      </p>
                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isSelected ? "text-[#005450]" : "text-slate-400"
                        }`}
                      />
                    </div>
                    <p className="text-slate-600 text-xs mt-0.5">
                      {dept.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
