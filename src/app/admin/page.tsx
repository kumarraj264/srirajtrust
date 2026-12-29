import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getAllSubmissions, getStorageMode } from "@/lib/submissions";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Hospital Admin Portal for managing OPD appointments, enquiries, and career applications.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  const initialData = authed ? await getAllSubmissions() : null;

  return (
    <section className="py-10 sm:py-14 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdminDashboard
          initialAuthenticated={authed}
          initialData={initialData}
          initialStorageMode={authed ? getStorageMode() : "local-json"}
        />
      </div>
    </section>
  );
}
