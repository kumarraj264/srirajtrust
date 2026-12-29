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

export interface EmailConfigStatus {
  provider: "smtp" | "resend" | "none";
  recipient: string;
  smtpHost: string;
  smtpPort: number;
  hasSmtpUser: boolean;
  hasSmtpPass: boolean;
  hasResendKey: boolean;
}

export function getEmailConfigStatus(): EmailConfigStatus {
  const recipient = (
    process.env.HOSPITAL_CONTACT_EMAIL || "srthospital@gmail.com"
  ).trim();
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const smtpPass = (process.env.SMTP_PASS || "").trim();
  const smtpHost = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const smtpPort = Number((process.env.SMTP_PORT || "465").trim()) || 465;
  const resendKey = (process.env.RESEND_API_KEY || "").trim();

  const provider =
    smtpUser && smtpPass ? "smtp" : resendKey ? "resend" : "none";

  return {
    provider,
    recipient,
    smtpHost,
    smtpPort,
    hasSmtpUser: Boolean(smtpUser),
    hasSmtpPass: Boolean(smtpPass),
    hasResendKey: Boolean(resendKey),
  };
}

export async function sendHospitalEmail({
  subject,
  html,
  replyTo,
  attachments,
}: SendHospitalEmailOptions): Promise<{ delivered: boolean; error?: string }> {
  const config = getEmailConfigStatus();
  const to = config.recipient;
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const rawSmtpPass = (process.env.SMTP_PASS || "").trim();

  // 1. Prefer SMTP (e.g. Gmail App Password) when SMTP_USER & SMTP_PASS are set
  if (smtpUser && rawSmtpPass) {
    const host = config.smtpHost;
    const port = config.smtpPort;
    const smtpPass = host.includes("gmail.com")
      ? rawSmtpPass.replace(/\s+/g, "")
      : rawSmtpPass;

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
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const from = (
    process.env.RESEND_FROM_EMAIL ||
    "Sri Raj Trust Hospital <onboarding@resend.dev>"
  ).trim();

  if (!apiKey) {
    console.info("[Hospital Email Dev Fallback]", {
      to,
      subject,
      replyTo,
      hasAttachments: Boolean(attachments?.length),
    });
    return {
      delivered: false,
      error:
        "No email provider configured on server (SMTP_USER/SMTP_PASS or RESEND_API_KEY missing).",
    };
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
