import fs from "fs";
import path from "path";
import { get } from "@vercel/blob";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getAllSubmissions, getCareerResume } from "@/lib/submissions";

const RESUME_DIR = path.join(process.cwd(), "data", "resumes");

export async function GET(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing application ID." }, { status: 400 });
  }

  const store = await getAllSubmissions();
  const career = store.careers.find((c) => c.id === id);
  if (!career) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  const safeName = career.resumeFilename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storageKey = `${career.id}-${safeName}`;

  const dbResume = await getCareerResume(career.id);
  if (dbResume) {
    return new NextResponse(new Uint8Array(dbResume.data), {
      status: 200,
      headers: {
        "Content-Type": dbResume.mimeType,
        "Content-Disposition": `attachment; filename="${safeName}"`,
      },
    });
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blobFile = await get(`resumes/${storageKey}`, { access: "private" });
      if (blobFile?.statusCode === 200 && blobFile.stream) {
        return new NextResponse(blobFile.stream, {
          status: 200,
          headers: {
            "Content-Type":
              blobFile.blob.contentType || "application/octet-stream",
            "Content-Disposition": `attachment; filename="${safeName}"`,
          },
        });
      }
    } catch (blobErr) {
      console.error("Failed to fetch resume from Vercel Blob:", blobErr);
    }
  }

  const filePath = path.join(RESUME_DIR, storageKey);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json(
      {
        error:
          "Resume file not found in storage (if submitted before this update, please check the HR email attachment).",
      },
      { status: 404 }
    );
  }

  const buffer = fs.readFileSync(filePath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${safeName}"`,
    },
  });
}
