import { MockProvider } from "./mock-provider";
import type { RegistryProvider } from "./types";

export type { AvailabilityResult, AvailabilityStatus, DomainRecord, RegistryProvider } from "./types";

let mock: MockProvider | undefined;

/** Returns the provider selected by REGISTRY_PROVIDER (default: "mock"). */
export function getRegistry(): RegistryProvider {
  const name = process.env.REGISTRY_PROVIDER ?? "mock";
  switch (name) {
    case "mock":
      mock ??= new MockProvider();
      return mock;
    case "cocca":
      throw new Error("CoccaProvider is not implemented yet (Phase 3, epic E-27).");
    default:
      throw new Error(`Unknown REGISTRY_PROVIDER "${name}". Use "mock" or "cocca".`);
  }
}
