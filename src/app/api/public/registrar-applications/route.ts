import { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/admin/db";
import { allowPublicSubmission, hasSameOrigin } from "@/lib/admin/security";

export const runtime = "nodejs";

const schema = z.object({
  companyName: z.string().trim().min(2).max(180),
  countryCode: z.string().regex(/^[A-Z]{2}$/),
  contactName: z.string().trim().min(2).max(120),
  email: z.string().email().max(254),
  phone: z.string().trim().min(5).max(40),
  website: z.string().url().max(300).optional().or(z.literal("")),
  icannAccredited: z.boolean(),
  technicalCapability: z.string().trim().min(30).max(4000),
  legalEntityConfirmed: z.literal(true),
  policyAcceptance: z.literal(true),
});

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) return Response.json({ error: "Requête non autorisée." }, { status: 403 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowPublicSubmission(`${ip}:${new URL(request.url).pathname}`)) return Response.json({ error: "Trop de demandes depuis cette adresse. Réessayez plus tard." }, { status: 429 });
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Veuillez vérifier les champs obligatoires." }, { status: 400 });

  const v = body.data;
  const result = await adminDb.query(
    `INSERT INTO registrar_applications
      (company_name, country_code, contact_name, email, phone, website, icann_accredited,
       technical_capability, legal_entity_confirmed, policy_acceptance)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id`,
    [v.companyName, v.countryCode, v.contactName, v.email.toLowerCase(), v.phone, v.website || null,
     v.icannAccredited, v.technicalCapability, v.legalEntityConfirmed, v.policyAcceptance],
  );
  return Response.json({ ok: true, reference: `RRA-${result.rows[0].id}` }, { status: 201 });
}
