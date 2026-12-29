import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getEmailConfigStatus, sendHospitalEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ config: getEmailConfigStatus() });
}

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = getEmailConfigStatus();
  const result = await sendHospitalEmail({
    subject: "[Test Email] Sri Raj Trust Hospital Admin Notification Check",
    html: `
      <h2>Email Delivery Test Successful</h2>
      <p>This is a test notification triggered from the Sri Raj Trust Hospital Admin Dashboard.</p>
      <p><strong>Provider:</strong> ${config.provider}</p>
      <p><strong>Recipient:</strong> ${config.recipient}</p>
      <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
    `,
  });

  return NextResponse.json({
    ...result,
    config,
  });
}
