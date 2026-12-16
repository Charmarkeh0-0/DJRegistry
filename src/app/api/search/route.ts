import type { NextRequest } from "next/server";
import { isZone } from "@/lib/domain/zones";
import { searchDomain } from "@/lib/registry/service";

// GET /api/search?q=example&zone=dj
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const zone = request.nextUrl.searchParams.get("zone") ?? "";
  const response = await searchDomain(q, isZone(zone) ? zone : undefined);
  return Response.json(response, { status: response.ok ? 200 : 400 });
}
