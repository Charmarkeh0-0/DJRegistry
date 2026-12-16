import type { NextRequest } from "next/server";
import { whoisLookup } from "@/lib/registry/service";

// GET /api/whois?domain=example.dj
export async function GET(request: NextRequest) {
  const domain = request.nextUrl.searchParams.get("domain") ?? "";
  const response = await whoisLookup(domain);
  if (!response.ok) return Response.json(response, { status: 400 });
  return Response.json(response, { status: response.record ? 200 : 404 });
}
