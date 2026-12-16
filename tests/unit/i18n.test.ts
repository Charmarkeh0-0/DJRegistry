import { describe, expect, it } from "vitest";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

function keyPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("i18n", () => {
  it("recognises supported locales only", () => {
    expect(isLocale("fr")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ar")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("has the same keys in every language", () => {
    const [reference, ...others] = locales.map((locale) => keyPaths(getDictionary(locale)).sort());
    for (const keys of others) {
      expect(keys).toEqual(reference);
    }
  });

  it("has no empty strings", () => {
    for (const locale of locales) {
      const dict = getDictionary(locale);
      for (const path of keyPaths(dict)) {
        const value = path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], dict);
        expect(value, `${locale}: ${path}`).not.toBe("");
      }
    }
  });
});
