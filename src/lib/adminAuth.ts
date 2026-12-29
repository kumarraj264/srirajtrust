import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "srt_admin_session";

export function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") return null;
  return "SriRaj@1985";
}

function hashSecret(value: string): string {
  return crypto.createHash("sha256").update(`srt-admin:${value}`).digest("hex");
}

export function verifyAdminPassword(candidate: string): boolean {
  const expectedPassword = getAdminPassword();
  if (!expectedPassword || !candidate) return false;
  const candidateHash = hashSecret(candidate);
  const expectedHash = hashSecret(expectedPassword);
  return crypto.timingSafeEqual(
    Buffer.from(candidateHash),
    Buffer.from(expectedHash)
  );
}

export function createAdminSessionValue(): string | null {
  const password = getAdminPassword();
  if (!password) return null;
  return hashSecret(password);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const expected = createAdminSessionValue();
  if (!expected) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token || token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}
