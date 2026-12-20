import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { verifyPassword } from "@/lib/admin/password";
import { setAdminSession } from "@/lib/admin/session";
import { allowLoginAttempt, hasSameOrigin } from "@/lib/admin/security";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(256),
});

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) return Response.json({ error: "Requête non autorisée." }, { status: 403 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowLoginAttempt(ip)) return Response.json({ error: "Trop de tentatives. Réessayez dans 15 minutes." }, { status: 429 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Identifiants invalides." }, { status: 400 });

  const email = parsed.data.email.toLowerCase();
  const result = await adminDb.query(
    "SELECT id, email, password_hash, is_active FROM admin_users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];
  if (!user || !user.is_active || !verifyPassword(parsed.data.password, user.password_hash)) {
    return Response.json({ error: "Adresse e-mail ou mot de passe incorrect." }, { status: 401 });
  }

  await adminDb.query("UPDATE admin_users SET last_login_at = NOW() WHERE id = $1", [user.id]);
  await setAdminSession(Number(user.id));
  return Response.json({ ok: true, redirectTo: "/admin" });
}
