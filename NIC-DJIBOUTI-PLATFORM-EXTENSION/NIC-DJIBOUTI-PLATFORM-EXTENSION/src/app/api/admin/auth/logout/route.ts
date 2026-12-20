import { NextRequest } from "next/server";
import { clearAdminSession } from "@/lib/admin/session";
import { hasSameOrigin } from "@/lib/admin/security";

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) return Response.json({ error: "Requête non autorisée." }, { status: 403 });
  await clearAdminSession();
  return Response.json({ ok: true });
}
