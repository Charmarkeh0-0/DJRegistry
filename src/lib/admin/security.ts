import type { NextRequest } from "next/server";

export function hasSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

const attempts = new Map<string, { count: number; resetAt: number }>();

export function allowLoginAttempt(key: string) {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (current.count >= 8) return false;
  current.count += 1;
  return true;
}


const publicSubmissions = new Map<string, { count: number; resetAt: number }>();

export function allowPublicSubmission(key: string) {
  const now = Date.now();
  const current = publicSubmissions.get(key);
  if (!current || current.resetAt <= now) {
    publicSubmissions.set(key, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}
