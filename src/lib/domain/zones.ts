/**
 * .dj zones the site accepts.
 * The registry policy (draft v0.1, Article 1.2) only covers names of the form "name.dj".
 * The list is kept so that second-level zones can be added later if the registry opens some.
 */
export const zoneDefinitions = [{ name: "dj", open: true }] as const;

export type Zone = (typeof zoneDefinitions)[number]["name"];

export const zones: readonly Zone[] = zoneDefinitions.map((z) => z.name);

/** Zones anyone can register in (restricted zones are not suggested as alternatives). */
export const openZones: readonly Zone[] = zoneDefinitions.filter((z) => z.open).map((z) => z.name);

export const defaultZone: Zone = "dj";

/**
 * Labels reserved as possible future zones (policy Annex C: com, gouv, edu, org), plus net and
 * info, which earlier versions of the site offered. "example.com.dj" is refused with a clear
 * message instead of being read as the name "com.dj".
 */
export const reservedSecondLevel: readonly string[] = ["com", "org", "net", "info", "edu", "gouv"];

export function isZone(value: string): value is Zone {
  return (zones as readonly string[]).includes(value);
}
