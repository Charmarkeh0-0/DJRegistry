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
    domain: "example.com.dj",
    status: ["active"],
    registeredAt: "2019-11-20",
    expiresAt: "2026-11-20",
    updatedAt: "2025-11-21",
    registrar: { id: "registrar-1", name: "Registrar Example 1" },
    registrant: { kind: "organization", name: "Example Trading Company" },
    nameservers: ["ns1.example.com.dj", "ns2.example.com.dj"],
    dnssec: false,
  },
  {
    domain: "ecole.edu.dj",
    status: ["active"],
    registeredAt: "2018-09-01",
    expiresAt: "2028-09-01",
    updatedAt: "2024-09-02",
    registrar: { id: "registrar-3", name: "Registrar Example 3" },
    registrant: { kind: "organization", name: "École Exemple" },
    nameservers: ["ns1.ecole.edu.dj"],
    dnssec: true,
  },
];

/** PLACEHOLDER reserved names, until the registration policy defines the real list. */
const reservedDomains = new Set([
  "nic.dj",
  "whois.dj",
  "registry.dj",
  "gouvernement.dj",
  "presidence.dj",
  "com.dj",
  "org.dj",
  "net.dj",
  "edu.dj",
  "gov.dj",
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
