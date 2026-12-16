import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { CONTENT_DIR, getNews, getPage, getRegistrars, listNews, listPageSlugs } from "@/lib/content";

/** Every content file, relative to content/{locale}/. */
function files(locale: string): string[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, locale), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.split(path.sep).join("/"))
    .sort();
}

describe("content", () => {
  it("has every page and article in both French and English", () => {
    const [reference, ...others] = locales.map(files);
    expect(reference.length).toBeGreaterThan(0);
    for (const list of others) expect(list).toEqual(reference);
  });

  it.each(locales)("has valid frontmatter in every %s page and article", (locale) => {
    for (const slug of listPageSlugs(locale)) {
      expect(getPage(locale, slug), slug.join("/")).not.toBeNull();
    }
    for (const item of listNews(locale)) {
      expect(getNews(locale, item.slug)?.html, item.slug).toBeTruthy();
    }
  });

  it("refuses paths that try to leave the content folder", () => {
    expect(getPage("fr", ["..", "..", "package"])).toBeNull();
    expect(getNews("fr", "../pages/about")).toBeNull();
  });

  it("has a valid registrar list with unique ids", () => {
    const registrars = getRegistrars();
    expect(registrars.length).toBeGreaterThan(0);
    expect(new Set(registrars.map((r) => r.id)).size).toBe(registrars.length);
  });
});
