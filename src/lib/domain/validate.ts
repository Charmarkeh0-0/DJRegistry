import { defaultZone, type Zone, zones } from "./zones";

export const LABEL_MIN_LENGTH = 2;
export const LABEL_MAX_LENGTH = 63;

export type DomainError =
  | "empty"
  | "tooShort"
  | "tooLong"
  | "invalidCharacters"
  | "hyphenPosition"
  | "notDj"
  | "idnNotSupported";

export interface ParsedDomain {
  /** The registrable part, e.g. "example" in "example.com.dj". */
  label: string;
  zone: Zone;
  /** Full name, e.g. "example.com.dj". */
  fqdn: string;
}

export type ParseResult = { ok: true; domain: ParsedDomain } | { ok: false; error: DomainError };

// Longest zones first, so "example.com.dj" matches "com.dj" before "dj".
const zonesBySpecificity = [...zones].sort((a, b) => b.length - a.length);

/**
 * Turns what a visitor typed ("Example", "example.dj", "https://www.example.com.dj/page")
 * into a validated .dj domain name.
 *
 * Rules (placeholders until the naming charter is written): letters a–z, digits and hyphens,
 * 2–63 characters, no hyphen at the start or end, internationalised names (IDN) not supported yet.
 */
export function parseDomain(input: string, fallbackZone: Zone = defaultZone): ParseResult {
  let name = input.trim().toLowerCase();
  name = name.replace(/^[a-z][a-z0-9+.-]*:\/\//, ""); // scheme, e.g. https://
  name = name.split(/[/?#]/)[0]; // path, query, fragment
  name = name.replace(/\.+$/, ""); // trailing dot
  if (name.startsWith("www.") && name.slice(4).includes(".")) name = name.slice(4);

  if (name === "") return { ok: false, error: "empty" };
  if (/[^\x00-\x7f]/.test(name)) return { ok: false, error: "idnNotSupported" };

  let label = name;
  let zone = fallbackZone;
  const matchedZone = zonesBySpecificity.find((z) => name.endsWith(`.${z}`));
  if (matchedZone) {
    label = name.slice(0, -(matchedZone.length + 1));
    zone = matchedZone;
  } else if (name.includes(".")) {
    return { ok: false, error: "notDj" };
  }

  // "shop.example.dj" → the registrable name is "example.dj".
  label = label.split(".").pop() ?? "";

  if (label === "") return { ok: false, error: "empty" };
  if (label.length < LABEL_MIN_LENGTH) return { ok: false, error: "tooShort" };
  if (label.length > LABEL_MAX_LENGTH) return { ok: false, error: "tooLong" };
  if (!/^[a-z0-9-]+$/.test(label)) return { ok: false, error: "invalidCharacters" };
  if (label.startsWith("-") || label.endsWith("-")) return { ok: false, error: "hyphenPosition" };
  if (label.slice(2, 4) === "--") return { ok: false, error: "idnNotSupported" }; // e.g. "xn--…"

  return { ok: true, domain: { label, zone, fqdn: `${label}.${zone}` } };
}
