import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "Sri Raj Trust Hospital API",
    timestamp: new Date().toISOString(),
  });
}
