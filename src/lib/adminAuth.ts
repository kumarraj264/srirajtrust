import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "srt_admin_session";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "SriRaj@1985";
}

function getSessionToken(): string {
  return crypto
    .createHash("sha256")
    .update(`srt-admin:${getAdminPassword()}`)
    .digest("hex");
}

export function createAdminSessionValue(): string {
  return getSessionToken();
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = getSessionToken();
  if (token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}
