/**
 * .dj zones offered in the search form.
 * The draft policy only covers "name.dj"; the second-level zones are listed for the
 * dropdown and may be adjusted when their official opening conditions are confirmed.
 */
export const zoneDefinitions = [
  { name: "dj", open: true },
  { name: "com.dj", open: true },
  { name: "org.dj", open: true },
  { name: "gouv.dj", open: true },
] as const;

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
