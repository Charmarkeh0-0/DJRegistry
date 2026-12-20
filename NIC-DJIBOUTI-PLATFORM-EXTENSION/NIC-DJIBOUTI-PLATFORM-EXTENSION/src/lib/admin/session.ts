import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminDb } from "./db";

const COOKIE_NAME = "nic_admin_session";
type SessionPayload = { sub: number; exp: number };

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
  }
  return value;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createSessionToken(userId: number) {
  const hours = Math.max(1, Math.min(12, Number(process.env.ADMIN_SESSION_TTL_HOURS || 8)));
  const payload: SessionPayload = { sub: userId, exp: Math.floor(Date.now() / 1000) + hours * 3600 };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function verifyToken(token: string): SessionPayload | null {
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const expected = Buffer.from(sign(body));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    if (!Number.isSafeInteger(payload.sub) || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setAdminSession(userId: number) {
  const jar = await cookies();
  const hours = Math.max(1, Math.min(12, Number(process.env.ADMIN_SESSION_TTL_HOURS || 8)));
  jar.set(COOKIE_NAME, createSessionToken(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: hours * 3600,
  });
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.set(COOKIE_NAME, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
}

export async function getAdmin() {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;

  const result = await adminDb.query(
    "SELECT id, email, full_name, role FROM admin_users WHERE id = $1 AND is_active = TRUE",
    [payload.sub],
  );
  return result.rows[0] ?? null;
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin as { id: number; email: string; full_name: string; role: string };
}


export function hasAdminRole(admin: { role: string }, allowed: string[]) {
  return allowed.includes(admin.role);
}


export async function requireAdminRole(allowed: string[]) {
  const admin = await requireAdmin();
  if (!hasAdminRole(admin, allowed)) redirect("/admin");
  return admin;
}
