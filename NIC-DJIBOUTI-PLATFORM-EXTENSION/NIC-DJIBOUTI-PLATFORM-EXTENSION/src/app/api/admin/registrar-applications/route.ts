import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { getAdmin, hasAdminRole } from "@/lib/admin/session";
import { hasSameOrigin } from "@/lib/admin/security";

export const runtime = "nodejs";

export async function GET() {
  const admin = await getAdmin();
  if (!admin) return Response.json({ error: "Non autorisé." }, { status: 401 });
  if (!hasAdminRole(admin, ["super_admin", "registry_manager"])) return Response.json({ error: "Droits insuffisants." }, { status: 403 });
  const result = await adminDb.query(
    `SELECT id, company_name, country_code, contact_name, email, phone, website,
            icann_accredited, status, created_at
     FROM registrar_applications ORDER BY created_at DESC LIMIT 200`,
  );
  return Response.json({ items: result.rows });
}

export async function PATCH(request: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return Response.json({ error: "Non autorisé." }, { status: 401 });
  if (!hasAdminRole(admin, ["super_admin", "registry_manager"])) return Response.json({ error: "Droits insuffisants." }, { status: 403 });
  if (!hasSameOrigin(request)) return Response.json({ error: "Requête non autorisée." }, { status: 403 });

  const schema = z.object({ id: z.number().int().positive(), status: z.enum(["new", "under_review", "approved", "rejected"]), notes: z.string().max(2000).optional() });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Données invalides." }, { status: 400 });

  const { id, status, notes = "" } = parsed.data;
  const result = await adminDb.query(
    `UPDATE registrar_applications SET status = $1, admin_notes = $2, updated_at = NOW()
     WHERE id = $3 RETURNING id`,
    [status, notes, id],
  );
  if (!result.rowCount) return Response.json({ error: "Demande introuvable." }, { status: 404 });
  await adminDb.query(
    "INSERT INTO admin_audit_log (admin_user_id, action, entity_type, entity_id, details) VALUES ($1,$2,$3,$4,$5)",
    [admin.id, "status_changed", "registrar_application", String(id), JSON.stringify({ status })],
  );
  return Response.json({ ok: true });
}
