# ADR-0004: Registry access through a `RegistryProvider` adapter

- **Status:** Accepted
- **Date:** 2026-12-16

## Context

The registry back-end will be **CoCCA**, but it is not available yet. The site must offer availability search and WHOIS/RDAP lookup from the start, and switch to CoCCA later without rewriting pages.

## Decision

All registry data goes through one interface in `src/lib/registry/`:

```ts
interface RegistryProvider {
  checkAvailability(name: string): Promise<AvailabilityResult>;
  lookupDomain(name: string): Promise<DomainRecord | null>; // RDAP-shaped
  getStatistics?(): Promise<RegistryStats>;
}
```

- `MockProvider` returns realistic fake data (Phases 1–2).
- `CoccaProvider` talks to CoCCA (Phase 3).
- The active provider is chosen with the `REGISTRY_PROVIDER=mock|cocca` environment variable.
- Domain name validation lives in `src/lib/domain/`, shared and unit-tested.

## Consequences

Pages and API routes never import a provider directly. The CoCCA integration is isolated to one file plus its tests.
