import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getAllSubmissions } from "@/lib/submissions";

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
  const filePath = path.join(RESUME_DIR, `${career.id}-${safeName}`);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json(
      { error: "Resume file not found on disk (may have been emailed only)." },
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
