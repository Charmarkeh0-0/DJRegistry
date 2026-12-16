/**
 * .dj zones the site accepts.
 * PLACEHOLDER: which second-level zones exist, and who may register them, is still an
 * open question (PLAN §11, question 2). Update this list once it is decided.
 */
export const zoneDefinitions = [
  { name: "dj", open: true },
  { name: "com.dj", open: true },
  { name: "org.dj", open: true },
  { name: "net.dj", open: true },
  { name: "edu.dj", open: false },
  { name: "gov.dj", open: false },
] as const;

export type Zone = (typeof zoneDefinitions)[number]["name"];

export const zones: readonly Zone[] = zoneDefinitions.map((z) => z.name);

/** Zones anyone can register in (restricted zones are not suggested as alternatives). */
export const openZones: readonly Zone[] = zoneDefinitions.filter((z) => z.open).map((z) => z.name);

export const defaultZone: Zone = "dj";

export function isZone(value: string): value is Zone {
  return (zones as readonly string[]).includes(value);
}
