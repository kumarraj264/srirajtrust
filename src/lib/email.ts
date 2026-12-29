import nodemailer from "nodemailer";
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
  const to = process.env.HOSPITAL_CONTACT_EMAIL || "srthospital@gmail.com";
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  // 1. Prefer SMTP (e.g. Gmail App Password) when SMTP_USER & SMTP_PASS are set
  if (smtpUser && smtpPass) {
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465);

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Sri Raj Trust Hospital" <${smtpUser}>`,
        to,
        subject,
        html,
        replyTo,
        attachments: attachments?.map((a) => ({
          filename: a.filename,
          content: a.content,
        })),
      });

      return { delivered: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("[SMTP Email Error]", { to, subject, message: msg });
      return { delivered: false, error: msg };
    }
  }

  // 2. Fallback to Resend if RESEND_API_KEY is set
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.RESEND_FROM_EMAIL ||
    "Sri Raj Trust Hospital <onboarding@resend.dev>";

  if (!apiKey) {
    console.info("[Hospital Email Dev Fallback]", {
      to,
      subject,
      replyTo,
      hasAttachments: Boolean(attachments?.length),
    });
    return { delivered: false };
  }

  try {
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
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[Resend Exception]", msg);
    return { delivered: false, error: msg };
  }
}
