import { type DomainError, type ParsedDomain, parseDomain } from "@/lib/domain/validate";
import { openZones, type Zone } from "@/lib/domain/zones";
import { getRegistry } from "./index";
import type { AvailabilityResult, DomainRecord, RegistryProvider } from "./types";

/**
 * What pages and API routes call. Validation, alternatives and privacy rules live here,
 * so they apply the same way to the mock and to CoCCA.
 */

export type SearchResponse =
  | { ok: false; error: DomainError }
  | {
      ok: true;
      query: ParsedDomain;
      result: AvailabilityResult;
      /** The same name in the other open zones. */
      alternatives: AvailabilityResult[];
    };

export async function searchDomain(
  input: string,
  zone?: Zone,
  registry: RegistryProvider = getRegistry(),
): Promise<SearchResponse> {
  const parsed = parseDomain(input, zone);
  if (!parsed.ok) return parsed;

  const { label, zone: queryZone, fqdn } = parsed.domain;
  const otherNames = openZones.filter((z) => z !== queryZone).map((z) => `${label}.${z}`);
  const [result, ...alternatives] = await Promise.all(
    [fqdn, ...otherNames].map((name) => registry.checkAvailability(name)),
  );
  return { ok: true, query: parsed.domain, result, alternatives };
}

export type WhoisResponse =
  | { ok: false; error: DomainError }
  | { ok: true; query: ParsedDomain; record: DomainRecord | null };

export async function whoisLookup(
  input: string,
  registry: RegistryProvider = getRegistry(),
): Promise<WhoisResponse> {
  const parsed = parseDomain(input);
  if (!parsed.ok) return parsed;

  const record = await registry.lookupDomain(parsed.domain.fqdn);
  return { ok: true, query: parsed.domain, record: record && redact(record) };
}

/** Hides personal data of individuals (data protection policy). Organisations stay visible. */
export function redact(record: DomainRecord): DomainRecord {
  if (record.registrant.kind !== "individual") return record;
  return { ...record, registrant: { kind: "individual", name: null } };
}
