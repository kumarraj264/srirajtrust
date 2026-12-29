import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  deleteSubmission,
  getAllSubmissions,
  updateSubmissionStatus,
} from "@/lib/submissions";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getAllSubmissions();
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as {
      category?: "appointments" | "enquiries" | "careers";
      id?: string;
      status?: string;
    };
    if (!body.category || !body.id || !body.status) {
      return NextResponse.json(
        { error: "Missing category, id, or status." },
        { status: 400 }
      );
    }
    const ok = await updateSubmissionStatus(
      body.category,
      body.id,
      body.status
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
    const body = (await req.json()) as {
      category?: "appointments" | "enquiries" | "careers";
      id?: string;
    };
    if (!body.category || !body.id) {
      return NextResponse.json(
        { error: "Missing category or id." },
        { status: 400 }
      );
    }
    const ok = await deleteSubmission(body.category, body.id);
    if (!ok) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
