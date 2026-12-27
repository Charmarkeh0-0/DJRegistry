import type { AvailabilityResult, DomainRecord, RegistryProvider } from "./types";

/**
 * Fake registry data for development and tests. All names are fictitious.
 * Try: example.dj (organisation), boutique.dj (individual, hidden), nic.dj (reserved).
 */
const registeredDomains: DomainRecord[] = [
  {
    domain: "example.dj",
    status: ["active"],
    registeredAt: "2021-03-14",
    expiresAt: "2027-03-14",
    updatedAt: "2026-02-01",
    registrar: { id: "registrar-1", name: "Registrar Example 1" },
    registrant: { kind: "organization", name: "Example Organisation SARL" },
    nameservers: ["ns1.example.dj", "ns2.example.dj"],
    dnssec: true,
  },
  {
    domain: "boutique.dj",
    status: ["active", "client transfer prohibited"],
    registeredAt: "2023-07-02",
    expiresAt: "2027-07-02",
    updatedAt: "2026-07-03",
    registrar: { id: "registrar-2", name: "Registrar Example 2" },
    registrant: { kind: "individual", name: "Private Person" },
    nameservers: ["ns1.registrar-example-2.com", "ns2.registrar-example-2.com"],
    dnssec: false,
  },
  {
    domain: "commerce-example.dj",
    status: ["active"],
    registeredAt: "2019-11-20",
    expiresAt: "2026-11-20",
    updatedAt: "2025-11-21",
    registrar: { id: "registrar-1", name: "Registrar Example 1" },
    registrant: { kind: "organization", name: "Example Trading Company" },
    nameservers: ["ns1.commerce-example.dj", "ns2.commerce-example.dj"],
    dnssec: false,
  },
  {
    domain: "exemple-info.dj",
    status: ["active"],
    registeredAt: "2018-09-01",
    expiresAt: "2028-09-01",
    updatedAt: "2024-09-02",
    registrar: { id: "registrar-3", name: "Registrar Example 3" },
    registrant: { kind: "organization", name: "Exemple Info" },
    nameservers: ["ns1.exemple-info.dj"],
    dnssec: true,
  },
];

/** Examples from the registry policy, Annex C. The full list is kept by the registry. */
const reservedDomains = new Set([
  // State institutions
  "presidence.dj",
  "gouvernement.dj",
  "armee.dj",
  // Local authorities and places
  "djibouti.dj",
  "ali-sabieh.dj",
  "tadjourah.dj",
  "obock.dj",
  // Emergency and public services
  "police.dj",
  "pompiers.dj",
  "urgence.dj",
  // Technical names
  "nic.dj",
  "whois.dj",
  "rdap.dj",
  "dns.dj",
  "registry.dj",
  // Codes that could serve as future zones
  "com.dj",
  "gouv.dj",
  "edu.dj",
  "org.dj",
  "net.dj",
  "info.dj",
]);

const byName = new Map(registeredDomains.map((record) => [record.domain, record]));

export class MockProvider implements RegistryProvider {
  async checkAvailability(domain: string): Promise<AvailabilityResult> {
    if (reservedDomains.has(domain)) return { domain, status: "reserved" };
    if (byName.has(domain)) return { domain, status: "registered" };
    return { domain, status: "available" };
  }

  async lookupDomain(domain: string): Promise<DomainRecord | null> {
    const record = byName.get(domain);
    // Return a copy so callers can't modify the fixtures.
    return record ? structuredClone(record) : null;
  }
}
