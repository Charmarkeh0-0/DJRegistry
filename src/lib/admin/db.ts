import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var nicAdminPool: Pool | undefined;
}

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured. See .env.admin.example.");
  }
  return new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : false,
  });
}

export const adminDb = globalThis.nicAdminPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalThis.nicAdminPool = adminDb;
}
