import { NextResponse } from "next/server";
import { getAdminPassword } from "@/lib/adminAuth";
import { getStorageMode } from "@/lib/submissions";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "Sri Raj Trust Hospital API",
    storage: getStorageMode(),
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
    blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    adminConfigured: Boolean(getAdminPassword()),
    timestamp: new Date().toISOString(),
  });
}
