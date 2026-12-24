import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "vy_admin";

function password(): string {
  return process.env.ADMIN_PASSWORD || "vineyark-demo";
}

function secret(): string {
  return process.env.ADMIN_SECRET || "vineyark-demo-secret-change-me";
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export function checkPassword(input: string): boolean {
  const expected = Buffer.from(password());
  const actual = Buffer.from(input);
  if (expected.length !== actual.length) {
    return false;
  }
  return timingSafeEqual(expected, actual);
}

export function sessionToken(): string {
  return sign("vineyark-admin-session");
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const expected = sessionToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function adminCookieName(): string {
  return COOKIE;
}
