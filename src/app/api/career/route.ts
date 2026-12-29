import fs from "fs";
import path from "path";
import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { z } from "zod";
import { escapeHtml, sendHospitalEmail } from "@/lib/email";
import { addCareerApplication } from "@/lib/submissions";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

const careerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(10, "Please enter a valid phone number.").max(15),
  address: z.string().trim().min(3, "Please enter your street address."),
  position: z.string().trim().min(2, "Please specify the post applying for."),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const raw = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      address: String(formData.get("address") || ""),
      position: String(formData.get("position") || ""),
      website: String(formData.get("website") || ""),
    };

    const parsed = careerSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid application data." },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ success: true });
    }

    const file = formData.get("resume");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Please attach your resume file." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Resume file must be 5MB or smaller." },
        { status: 400 }
      );
    }

    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      return NextResponse.json(
        { error: "Only PDF, DOC, and DOCX resume files are accepted." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const created = await addCareerApplication({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      address: parsed.data.address,
      position: parsed.data.position,
      resumeFilename: file.name,
    });

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storageKey = `${created.id}-${safeName}`;

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        await put(`resumes/${storageKey}`, buffer, {
          access: "private",
          contentType: file.type || "application/octet-stream",
        });
      } catch (blobErr) {
        console.error("Could not persist resume file to Vercel Blob:", blobErr);
      }
    } else {
      try {
        const resumeDir = path.join(process.cwd(), "data", "resumes");
        if (!fs.existsSync(resumeDir)) {
          fs.mkdirSync(resumeDir, { recursive: true });
        }
        fs.writeFileSync(path.join(resumeDir, storageKey), buffer);
      } catch (fsErr) {
        console.warn("Could not persist resume file locally:", fsErr);
      }
    }

    await sendHospitalEmail({
      subject: `[Career Application] ${parsed.data.position} — ${parsed.data.name}`,
      replyTo: parsed.data.email,
      html: `
        <h2>New Career Application</h2>
        <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>
        <p><strong>Address:</strong> ${escapeHtml(parsed.data.address)}</p>
        <p><strong>Post Applying For:</strong> ${escapeHtml(parsed.data.position)}</p>
        <p><strong>Resume Attached:</strong> ${escapeHtml(file.name)}</p>
      `,
      attachments: [{ filename: file.name, content: buffer }],
    });

    return NextResponse.json({
      success: true,
      message:
        "Your application and resume have been submitted successfully. Our HR department will review them shortly.",
    });
  } catch (error) {
    console.error("Career API error:", error);
    return NextResponse.json(
      { error: "Failed to submit career application." },
      { status: 500 }
    );
  }
}
