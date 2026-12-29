import { Resend } from "resend";

export function escapeHtml(input: string): string {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface SendHospitalEmailOptions {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer }[];
}

export async function sendHospitalEmail({
  subject,
  html,
  replyTo,
  attachments,
}: SendHospitalEmailOptions): Promise<{ delivered: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.HOSPITAL_CONTACT_EMAIL || "srthospital@gmail.com";
  const from =
    process.env.RESEND_FROM_EMAIL || "Sri Raj Trust Hospital <onboarding@resend.dev>";

  if (!apiKey) {
    console.info("[Hospital Email Dev Fallback]", {
      to,
      subject,
      replyTo,
      hasAttachments: Boolean(attachments?.length),
    });
    return { delivered: false };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
    replyTo,
    attachments,
  });

  if (error) {
    console.error("[Hospital Email Error]", {
      to,
      subject,
      message: error.message,
      name: error.name,
    });
    return { delivered: false, error: error.message };
  }

  return { delivered: true };
}
