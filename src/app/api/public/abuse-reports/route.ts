import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { allowPublicSubmission, hasSameOrigin } from "@/lib/admin/security";

export const runtime = "nodejs";

const schema = z.object({
  domainName: z.string().trim().min(3).max(253).regex(/^[a-z0-9.-]+$/i),
  abuseType: z.enum(["phishing", "malware", "spam", "fraud", "illegal_content", "other"]),
  description: z.string().trim().min(30).max(5000),
  evidenceUrl: z.string().url().max(1000).optional().or(z.literal("")),
  reporterEmail: z.string().email().max(254).optional().or(z.literal("")),
});

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) return Response.json({ error: "Requête non autorisée." }, { status: 403 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowPublicSubmission(`${ip}:${new URL(request.url).pathname}`)) return Response.json({ error: "Trop de demandes depuis cette adresse. Réessayez plus tard." }, { status: 429 });
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Veuillez vérifier les informations du signalement." }, { status: 400 });

  const v = body.data;
  const result = await adminDb.query(
    `INSERT INTO abuse_reports (domain_name, abuse_type, description, evidence_url, reporter_email)
     VALUES ($1,$2,$3,$4,$5) RETURNING id`,
    [v.domainName.toLowerCase(), v.abuseType, v.description, v.evidenceUrl || null, v.reporterEmail || null],
  );
  return Response.json({ ok: true, reference: `ABUSE-${result.rows[0].id}` }, { status: 201 });
}
