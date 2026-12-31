"use client";

import React, { useRef, useState } from "react";
import {
  CalendarCheck,
  MessageSquare,
  Briefcase,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  Phone,
  Mail,
  Clock,
  Download,
} from "lucide-react";
import type {
  AppointmentRecord,
  CareerRecord,
  EnquiryRecord,
  SubmissionsStore,
} from "@/lib/submissions";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialData: SubmissionsStore | null;
  initialStorageMode?: "postgres" | "local-json";
}

const EMPTY_STORE: SubmissionsStore = {
  appointments: [],
  enquiries: [],
  careers: [],
};

export function AdminDashboard({
  initialAuthenticated,
  initialData,
  initialStorageMode = "local-json",
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [data, setData] = useState<SubmissionsStore>(initialData || EMPTY_STORE);
  const [storageMode, setStorageMode] = useState<"postgres" | "local-json">(
    initialStorageMode
  );
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<"appointments" | "enquiries" | "careers">(
    "appointments"
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [emailTestResult, setEmailTestResult] = useState<{
    delivered: boolean;
    message: string;
  } | null>(null);

  const handleTestEmail = async () => {
    setTestingEmail(true);
    setEmailTestResult(null);
    try {
      const res = await fetch("/api/admin/test-email", { method: "POST" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = (await res.json()) as {
        delivered?: boolean;
        error?: string;
        config?: {
          provider?: string;
          recipient?: string;
          smtpHost?: string;
          smtpPort?: number;
          hasSmtpUser?: boolean;
          hasSmtpPass?: boolean;
        };
      };
      if (json.delivered) {
        setEmailTestResult({
          delivered: true,
          message: `Test email sent to ${json.config?.recipient || "hospital email"} via ${json.config?.provider?.toUpperCase() || "SMTP"}.`,
        });
      } else {
        setEmailTestResult({
          delivered: false,
          message:
            json.error ||
            `Email failed (provider: ${json.config?.provider || "none"}, SMTP_USER set: ${json.config?.hasSmtpUser ? "yes" : "no"}, SMTP_PASS set: ${json.config?.hasSmtpPass ? "yes" : "no"}).`,
        });
      }
    } catch {
      setEmailTestResult({
        delivered: false,
        message: "Network error while testing email delivery.",
      });
    } finally {
      setTestingEmail(false);
    }
  };

  const fetchSubmissions = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/submissions", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as SubmissionsStore & {
          storageMode?: "postgres" | "local-json";
        };
        setData({
          appointments: json.appointments || [],
          enquiries: json.enquiries || [],
          careers: json.careers || [],
        });
        if (json.storageMode) {
          setStorageMode(json.storageMode);
        }
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setLoginError(err.error || "Invalid password.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await fetchSubmissions();
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(EMPTY_STORE);
  };

  const handleStatusChange = async (
    category: "appointments" | "enquiries" | "careers",
    id: string,
    status: string
  ) => {
    const res = await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, id, status }),
    });
    if (res.ok) {
      await fetchSubmissions();
    }
  };

  const handleDelete = async (
    category: "appointments" | "enquiries" | "careers",
    id: string
  ) => {
    const res = await fetch("/api/admin/submissions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, id }),
    });
    if (res.ok) {
      await fetchSubmissions();
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return iso;
    }
  };

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-[#E5E3DC] shadow-sm p-5 sm:p-8 space-y-6 min-w-0 w-full">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-[#004D49]">
              Hospital Admin Portal
            </h1>
            <p className="text-xs text-slate-500">
              Sign in to view OPD appointments &amp; patient enquiries
            </p>
          </div>
        </div>

        {loginError && (
          <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700 break-words">
            {loginError}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="min-w-0">
            <label
              htmlFor="admin-password"
              className="block text-sm sm:text-xs font-semibold text-[#004D49] mb-1.5"
            >
              Admin Password <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
            />
          </div>

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full min-h-[44px] bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 text-white font-semibold py-3 rounded-full text-base sm:text-sm transition-colors"
          >
            {loggingIn ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  const q = search.trim().toLowerCase();

  const filteredAppointments = data.appointments.filter((a: AppointmentRecord) => {
    const statusOk = statusFilter === "all" || a.status === statusFilter;
    const qOk =
      !q ||
      a.patientName.toLowerCase().includes(q) ||
      a.phone.toLowerCase().includes(q) ||
      a.specialty.toLowerCase().includes(q) ||
      a.id.toLowerCase().includes(q);
    return statusOk && qOk;
  });

  const filteredEnquiries = data.enquiries.filter((e: EnquiryRecord) => {
    const statusOk = statusFilter === "all" || e.status === statusFilter;
    const qOk =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.message.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q);
    return statusOk && qOk;
  });

  const filteredCareers = data.careers.filter((c: CareerRecord) => {
    const statusOk = statusFilter === "all" || c.status === statusFilter;
    const qOk =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.position.toLowerCase().includes(q);
    return statusOk && qOk;
  });

  const pendingAppointments = data.appointments.filter(
    (a) => a.status === "pending"
  ).length;
  const newEnquiries = data.enquiries.filter((e) => e.status === "new").length;

  const handleExportCsv = () => {
    const esc = (v: string) => `"${String(v || "").replace(/"/g, '""')}"`;
    let headers: string[] = [];
    let rows: string[][] = [];

    if (tab === "appointments") {
      headers = [
        "ID",
        "Created At",
        "Status",
        "Patient Name",
        "Phone",
        "Email",
        "Specialty",
        "Doctor",
        "Preferred Date",
        "Time Slot",
        "Notes",
      ];
      rows = filteredAppointments.map((a) => [
        a.id,
        a.createdAt,
        a.status,
        a.patientName,
        a.phone,
        a.email,
        a.specialty,
        a.doctor,
        a.preferredDate,
        a.timeSlot,
        a.notes,
      ]);
    } else if (tab === "enquiries") {
      headers = [
        "ID",
        "Created At",
        "Status",
        "Type",
        "Name",
        "Phone",
        "Email",
        "Message",
      ];
      rows = filteredEnquiries.map((e) => [
        e.id,
        e.createdAt,
        e.status,
        e.type,
        e.name,
        e.phone,
        e.email,
        e.message,
      ]);
    } else {
      headers = [
        "ID",
        "Created At",
        "Status",
        "Name",
        "Phone",
        "Email",
        "Address",
        "Position",
        "Resume",
      ];
      rows = filteredCareers.map((c) => [
        c.id,
        c.createdAt,
        c.status,
        c.name,
        c.phone,
        c.email,
        c.address,
        c.position,
        c.resumeFilename,
      ]);
    }

    const csv = [headers, ...rows]
      .map((r) => r.map(esc).join(","))
      .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tab}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 min-w-0 w-full max-w-full">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0">
        <div className="min-w-0">
          <span className="inline-block px-3 py-1 rounded-full bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] text-xs font-semibold">
            Reception &amp; OPD Desk
          </span>
          <h1 className="text-[clamp(1.5rem,1.2rem+1.5vw,1.875rem)] font-bold text-[#004D49] mt-2">
            Admin Dashboard
          </h1>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#005450] hover:bg-[#003D3A] text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handleTestEmail}
            disabled={testingEmail}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5E3DC] hover:border-[#005450] text-xs sm:text-sm font-semibold text-[#004D49] disabled:opacity-60 transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{testingEmail ? "Sending..." : "Test Email"}</span>
          </button>
          <button
            type="button"
            onClick={fetchSubmissions}
            disabled={refreshing}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5E3DC] hover:border-[#005450] text-xs sm:text-sm font-semibold text-[#004D49] transition-colors"
          >
            <RefreshCw
              className={`w-4 h-4 shrink-0 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-xs sm:text-sm font-semibold text-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {emailTestResult && (
        <div
          role="status"
          className={`rounded-2xl border p-4 text-xs sm:text-sm ${
            emailTestResult.delivered
              ? "border-emerald-300 bg-emerald-50 text-emerald-950"
              : "border-red-300 bg-red-50 text-red-950"
          }`}
        >
          <strong>
            {emailTestResult.delivered
              ? "Email Delivery Working:"
              : "Email Delivery Failed:"}
          </strong>{" "}
          {emailTestResult.message}
        </div>
      )}

      {/* KPI Summary Cards */}
      {storageMode === "local-json" && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950"
        >
          <strong>Database Not Connected (`DATABASE_URL` / `POSTGRES_URL` missing):</strong>{" "}
          Submissions are currently using temporary local storage. On Vercel/serverless
          hosting, appointments and enquiries will not persist across requests until you
          connect a PostgreSQL database (Neon/Supabase) in Vercel &rarr; Storage and
          redeploy.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Total Appointments
            </p>
            <p className="text-3xl font-bold text-[#004D49] mt-1">
              {data.appointments.length}
            </p>
            <p className="text-xs text-amber-700 font-medium mt-1">
              {pendingAppointments} pending confirmation
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EFF4F2] text-[#005450] flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Total Enquiries
            </p>
            <p className="text-3xl font-bold text-[#004D49] mt-1">
              {data.enquiries.length}
            </p>
            <p className="text-xs text-teal-700 font-medium mt-1">
              {newEnquiries} new unread
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EFF4F2] text-[#005450] flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Career Applications
            </p>
            <p className="text-3xl font-bold text-[#004D49] mt-1">
              {data.careers.length}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Resumes &amp; job inquiries
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EFF4F2] text-[#005450] flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs + Search + Status Filter */}
      {(() => {
        const adminTabs = [
          {
            id: "appointments" as const,
            label: `Appointments (${data.appointments.length})`,
          },
          {
            id: "enquiries" as const,
            label: `Enquiries (${data.enquiries.length})`,
          },
          {
            id: "careers" as const,
            label: `Careers (${data.careers.length})`,
          },
        ];

        const handleTabKeyDown = (
          e: React.KeyboardEvent<HTMLButtonElement>,
          index: number
        ) => {
          let nextIndex: number | null = null;
          if (e.key === "ArrowRight") {
            nextIndex = (index + 1) % adminTabs.length;
          } else if (e.key === "ArrowLeft") {
            nextIndex = (index - 1 + adminTabs.length) % adminTabs.length;
          } else if (e.key === "Home") {
            nextIndex = 0;
          } else if (e.key === "End") {
            nextIndex = adminTabs.length - 1;
          }
          if (nextIndex !== null) {
            e.preventDefault();
            setTab(adminTabs[nextIndex].id);
            setStatusFilter("all");
            tabRefs.current[nextIndex]?.focus();
          }
        };

        return (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 min-w-0">
            <div
              role="tablist"
              aria-label="Submission categories"
              className="flex flex-wrap gap-2 min-w-0"
            >
              {adminTabs.map((t, index) => {
                const isActive = tab === t.id;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`admin-tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`admin-panel-${t.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => {
                      setTab(t.id);
                      setStatusFilter("all");
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005450] ${
                      isActive
                        ? "bg-[#005450] text-white"
                        : "bg-white text-slate-700 border border-[#E5E3DC] hover:border-[#005450]"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto min-w-0">
              <div className="relative flex-1 sm:w-64 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-search"
                  name="adminSearch"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, phone, ID..."
                  className="w-full min-w-0 max-w-full min-h-[44px] pl-9 pr-4 py-2 rounded-full bg-white border border-[#E5E3DC] text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
                />
              </div>

              <select
                id="admin-status-filter"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className="w-full sm:w-auto min-w-0 max-w-full min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#E5E3DC] text-[16px] sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#005450]"
              >
                <option value="all">All Statuses</option>
                {tab === "appointments" && (
                  <>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </>
                )}
                {tab === "enquiries" && (
                  <>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="resolved">Resolved</option>
                  </>
                )}
                {tab === "careers" && (
                  <>
                    <option value="new">New</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="reviewed">Reviewed</option>
                  </>
                )}
              </select>
            </div>
          </div>
        );
      })()}

      {/* Appointments List */}
      {tab === "appointments" && (
        <div
          id="admin-panel-appointments"
          role="tabpanel"
          aria-labelledby="admin-tab-appointments"
          className="space-y-4 min-w-0"
        >
          {filteredAppointments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 text-center text-sm text-slate-500">
              No appointment requests found yet. Submissions from{" "}
              <code className="font-mono">/book-appointment</code> will appear
              here automatically.
            </div>
          ) : (
            filteredAppointments.map((apt) => (
              <article
                key={apt.id}
                className="bg-white rounded-2xl border border-[#E5E3DC] p-4 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 min-w-0"
              >
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#004D49] min-w-0 break-all">
                      {apt.id}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EFF4F2] text-[#005450] break-words">
                      {apt.specialty}
                    </span>
                    <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      {formatDate(apt.createdAt)}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#004D49] break-words">
                    {apt.patientName}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 min-w-0">
                    <a
                      href={`tel:${apt.phone}`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold text-[#005450] hover:underline break-all"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{apt.phone}</span>
                    </a>
                    {apt.email && (
                      <a
                        href={`mailto:${apt.email}`}
                        className="inline-flex items-center gap-1.5 min-h-[36px] hover:underline min-w-0 break-all"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="min-w-0 break-all">{apt.email}</span>
                      </a>
                    )}
                    <span className="break-words">
                      <strong>Visit:</strong> {apt.preferredDate} ({apt.timeSlot})
                    </span>
                    {apt.doctor && (
                      <span className="break-words">
                        <strong>Doctor:</strong> {apt.doctor}
                      </span>
                    )}
                  </div>

                  {apt.notes && (
                    <p className="text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg break-words">
                      Notes: {apt.notes}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 w-full lg:w-auto shrink-0">
                  <select
                    value={apt.status}
                    onChange={(e) =>
                      handleStatusChange("appointments", apt.id, e.target.value)
                    }
                    aria-label={`Status for ${apt.patientName}`}
                    className="flex-1 sm:flex-initial min-w-0 max-w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E3DC] text-[16px] sm:text-xs font-semibold bg-slate-50 text-[#004D49]"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete("appointments", apt.id)}
                    aria-label={`Delete appointment ${apt.id}`}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* Enquiries List */}
      {tab === "enquiries" && (
        <div
          id="admin-panel-enquiries"
          role="tabpanel"
          aria-labelledby="admin-tab-enquiries"
          className="space-y-4 min-w-0"
        >
          {filteredEnquiries.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 text-center text-sm text-slate-500">
              No enquiries found yet. Submissions from{" "}
              <code className="font-mono">/contact-us</code> and{" "}
              <code className="font-mono">/nursing-paramedical</code> will
              appear here automatically.
            </div>
          ) : (
            filteredEnquiries.map((enq) => (
              <article
                key={enq.id}
                className="bg-white rounded-2xl border border-[#E5E3DC] p-4 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 min-w-0"
              >
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#004D49] min-w-0 break-all">
                      {enq.id}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        enq.type === "admission"
                          ? "bg-amber-50 text-amber-800"
                          : "bg-[#EFF4F2] text-[#005450]"
                      }`}
                    >
                      {enq.type === "admission"
                        ? "Admission Inquiry"
                        : "Contact Inquiry"}
                    </span>
                    <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      {formatDate(enq.createdAt)}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#004D49] break-words">
                    {enq.name}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 min-w-0">
                    <a
                      href={`tel:${enq.phone}`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold text-[#005450] hover:underline break-all"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{enq.phone}</span>
                    </a>
                    {enq.email && (
                      <a
                        href={`mailto:${enq.email}`}
                        className="inline-flex items-center gap-1.5 min-h-[36px] hover:underline min-w-0 break-all"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="min-w-0 break-all">{enq.email}</span>
                      </a>
                    )}
                  </div>

                  <p className="text-sm text-slate-700 bg-slate-50 px-3.5 py-2.5 rounded-xl break-words">
                    {enq.message}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 w-full lg:w-auto shrink-0">
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      handleStatusChange("enquiries", enq.id, e.target.value)
                    }
                    aria-label={`Status for ${enq.name}`}
                    className="flex-1 sm:flex-initial min-w-0 max-w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E3DC] text-[16px] sm:text-xs font-semibold bg-slate-50 text-[#004D49]"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="resolved">Resolved</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete("enquiries", enq.id)}
                    aria-label={`Delete enquiry ${enq.id}`}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* Career Applications List */}
      {tab === "careers" && (
        <div
          id="admin-panel-careers"
          role="tabpanel"
          aria-labelledby="admin-tab-careers"
          className="space-y-4 min-w-0"
        >
          {filteredCareers.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E3DC] p-6 sm:p-10 text-center text-sm text-slate-500">
              No career applications found yet. Submissions from{" "}
              <code className="font-mono">/career</code> will appear here
              automatically.
            </div>
          ) : (
            filteredCareers.map((car) => (
              <article
                key={car.id}
                className="bg-white rounded-2xl border border-[#E5E3DC] p-4 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 min-w-0"
              >
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#004D49] min-w-0 break-all">
                      {car.id}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EFF4F2] text-[#005450] break-words">
                      {car.position}
                    </span>
                    <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      {formatDate(car.createdAt)}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[#004D49] break-words">
                    {car.name}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 min-w-0">
                    <a
                      href={`tel:${car.phone}`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold text-[#005450] hover:underline break-all"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{car.phone}</span>
                    </a>
                    <a
                      href={`mailto:${car.email}`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] hover:underline min-w-0 break-all"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="min-w-0 break-all">{car.email}</span>
                    </a>
                    <span className="min-w-0 break-words">
                      <strong>Address:</strong> {car.address}
                    </span>
                    <a
                      href={`/api/admin/resume?id=${encodeURIComponent(car.id)}`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold text-[#005450] hover:underline min-w-0 break-all"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span className="min-w-0 break-all">
                        Download Resume ({car.resumeFilename})
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 w-full lg:w-auto shrink-0">
                  <select
                    value={car.status}
                    onChange={(e) =>
                      handleStatusChange("careers", car.id, e.target.value)
                    }
                    aria-label={`Status for ${car.name}`}
                    className="flex-1 sm:flex-initial min-w-0 max-w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5E3DC] text-[16px] sm:text-xs font-semibold bg-slate-50 text-[#004D49]"
                  >
                    <option value="new">New</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="reviewed">Reviewed</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete("careers", car.id)}
                    aria-label={`Delete application ${car.id}`}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
