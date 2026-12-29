import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  deleteSubmission,
  getAllSubmissions,
  getStorageMode,
  updateSubmissionStatus,
  VALID_STATUSES,
  type SubmissionCategory,
} from "@/lib/submissions";

export const dynamic = "force-dynamic";

const categorySchema = z.enum(["appointments", "enquiries", "careers"]);

const patchSchema = z
  .object({
    category: categorySchema,
    id: z.string().trim().min(1),
    status: z.string().trim().min(1),
  })
  .refine(
    (data) => VALID_STATUSES[data.category].includes(data.status),
    { message: "Invalid status for category." }
  );

const deleteSchema = z.object({
  category: categorySchema,
  id: z.string().trim().min(1),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getAllSubmissions();
  return NextResponse.json({ ...data, storageMode: getStorageMode() });
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const parsed = patchSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid category, id, or status." },
        { status: 400 }
      );
    }
    const ok = await updateSubmissionStatus(
      parsed.data.category as SubmissionCategory,
      parsed.data.id,
      parsed.data.status
    );
    if (!ok) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const parsed = deleteSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Missing or invalid category or id." },
        { status: 400 }
      );
    }
    const ok = await deleteSubmission(
      parsed.data.category as SubmissionCategory,
      parsed.data.id
    );
    if (!ok) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
