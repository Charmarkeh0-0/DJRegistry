import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { getAdmin, hasAdminRole } from "@/lib/admin/session";
import { hasSameOrigin } from "@/lib/admin/security";

export const runtime = "nodejs";

export async function GET() {
  const admin = await getAdmin();
  if (!admin) return Response.json({ error: "Non autorisé." }, { status: 401 });
  if (!hasAdminRole(admin, ["super_admin", "registry_manager", "abuse_officer"])) return Response.json({ error: "Droits insuffisants." }, { status: 403 });
  const result = await adminDb.query(
    `SELECT id, domain_name, abuse_type, description, evidence_url, reporter_email, status, created_at
     FROM abuse_reports ORDER BY created_at DESC LIMIT 200`,
  );
  return Response.json({ items: result.rows });
}

export async function PATCH(request: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return Response.json({ error: "Non autorisé." }, { status: 401 });
  if (!hasAdminRole(admin, ["super_admin", "registry_manager", "abuse_officer"])) return Response.json({ error: "Droits insuffisants." }, { status: 403 });
  if (!hasSameOrigin(request)) return Response.json({ error: "Requête non autorisée." }, { status: 403 });

  const schema = z.object({ id: z.number().int().positive(), status: z.enum(["new", "under_review", "resolved", "closed"]), notes: z.string().max(2000).optional() });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Données invalides." }, { status: 400 });

  const { id, status, notes = "" } = parsed.data;
  const result = await adminDb.query(
    `UPDATE abuse_reports SET status = $1, admin_notes = $2, updated_at = NOW()
     WHERE id = $3 RETURNING id`,
    [status, notes, id],
  );
  if (!result.rowCount) return Response.json({ error: "Signalement introuvable." }, { status: 404 });
  await adminDb.query(
    "INSERT INTO admin_audit_log (admin_user_id, action, entity_type, entity_id, details) VALUES ($1,$2,$3,$4,$5)",
    [admin.id, "status_changed", "abuse_report", String(id), JSON.stringify({ status })],
  );
  return Response.json({ ok: true });
}
