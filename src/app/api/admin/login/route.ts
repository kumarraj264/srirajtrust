import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionValue,
  getAdminPassword,
  verifyAdminPassword,
} from "@/lib/adminAuth";

export async function POST(req: Request) {
  try {
    if (!getAdminPassword()) {
      return NextResponse.json(
        { error: "Admin login is disabled until ADMIN_PASSWORD is configured." },
        { status: 503 }
      );
    }

    const body = (await req.json()) as { password?: string };
    const password = String(body.password || "");

    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { error: "Incorrect admin password." },
        { status: 401 }
      );
    }

    const sessionValue = createAdminSessionValue();
    if (!sessionValue) {
      return NextResponse.json(
        { error: "Admin session could not be initialized." },
        { status: 503 }
      );
    }

    const isHttps =
      req.headers.get("x-forwarded-proto") === "https" ||
      req.url.startsWith("https://");

    const res = NextResponse.json({ success: true });
    res.cookies.set(ADMIN_COOKIE_NAME, sessionValue, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 12, // 12 hours
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
