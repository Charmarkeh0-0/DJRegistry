import type { Locale } from "./config";
import en from "./dictionaries/en.json";
import fr from "./dictionaries/fr.json";

export type Dictionary = typeof fr;

// `satisfies` makes the type check fail if a key exists in French but not in English.
const dictionaries = { fr, en } satisfies Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
