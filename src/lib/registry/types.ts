export type AvailabilityStatus = "available" | "registered" | "reserved";

export interface AvailabilityResult {
  domain: string;
  status: AvailabilityStatus;
}

export interface Registrant {
  kind: "individual" | "organization";
  /** null when hidden for privacy. */
  name: string | null;
}

/** Simplified view of an RDAP domain record. */
export interface DomainRecord {
  domain: string;
  /** RDAP statuses, e.g. "active", "client transfer prohibited". */
  status: string[];
  /** ISO dates (YYYY-MM-DD). */
  registeredAt: string;
  expiresAt: string;
  updatedAt: string;
  registrar: { id: string; name: string };
  registrant: Registrant;
  nameservers: string[];
  dnssec: boolean;
}

/**
 * The only way the site talks to the registry (ADR-0004).
 * Implementations receive a domain that has already been validated by `parseDomain`.
 */
export interface RegistryProvider {
  checkAvailability(domain: string): Promise<AvailabilityResult>;
  lookupDomain(domain: string): Promise<DomainRecord | null>;
}
