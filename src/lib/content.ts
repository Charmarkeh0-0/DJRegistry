import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import type { Locale } from "@/i18n/config";

/**
 * Reads site content from the `content/` folder (ADR-0003):
 *   content/{fr,en}/pages/**\/*.md   → content pages (policies, FAQ, about…)
 *   content/{fr,en}/news/*.md        → news articles
 *   content/data/registrars.json     → registrar directory
 *
 * Content is written by the team and reviewed in pull requests, so the HTML produced
 * from Markdown is trusted.
 */

export const CONTENT_DIR = path.join(process.cwd(), "content");

// YAML turns 2026-12-16 into a Date; keep dates as "YYYY-MM-DD" strings.
const isoDate = z
  .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.date()])
  .transform((value) => (typeof value === "string" ? value : value.toISOString().slice(0, 10)));

export const pageFrontmatter = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  updated: isoDate,
  /** Position in the section menu (lowest first). */
  order: z.number().int().optional(),
  /** true while the text is a placeholder waiting for the content team. */
  placeholder: z.boolean().default(false),
});

export const newsFrontmatter = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: isoDate,
  category: z.enum(["registry", "registrars", "events"]),
  placeholder: z.boolean().default(false),
});

export const registrarSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  /** ISO 3166-1 alpha-2 country code, e.g. "DJ". */
  country: z.string().regex(/^[A-Z]{2}$/),
  website: z.url(),
  email: z.email(),
  phone: z.string().min(1),
  services: z.array(z.enum(["hosting", "email", "ssl", "dnssec"])),
  /** ISO 639-1 language codes, e.g. "fr". */
  languages: z.array(z.string().regex(/^[a-z]{2}$/)),
});

export type PageMeta = z.infer<typeof pageFrontmatter> & { slug: string[] };
export type Page = PageMeta & { html: string };
export type NewsMeta = z.infer<typeof newsFrontmatter> & { slug: string };
export type NewsArticle = NewsMeta & { html: string };
export type Registrar = z.infer<typeof registrarSchema>;

const SEGMENT = /^[a-z0-9-]+$/;

function render(markdown: string): string {
  return marked.parse(markdown, { async: false });
}

function readMarkdown<T extends z.ZodType>(file: string, schema: T) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in ${path.relative(process.cwd(), file)}: ${parsed.error.message}`);
  }
  return { data: parsed.data as z.infer<T>, content };
}

/** All Markdown files under a folder, as paths relative to it without ".md". */
function listMarkdown(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -3).split(path.sep).join("/"))
    .sort();
}

// ---------- Pages ----------

const pagesDir = (locale: Locale) => path.join(CONTENT_DIR, locale, "pages");

export function listPageSlugs(locale: Locale): string[][] {
  return listMarkdown(pagesDir(locale)).map((file) => file.split("/"));
}

export function getPage(locale: Locale, slug: string[]): Page | null {
  if (slug.length === 0 || !slug.every((segment) => SEGMENT.test(segment))) return null;
  const file = path.join(pagesDir(locale), ...slug) + ".md";
  if (!fs.existsSync(file)) return null;
  const { data, content } = readMarkdown(file, pageFrontmatter);
  return { ...data, slug, html: render(content) };
}

/** Pages in the same folder (e.g. all policies), sorted by `order` then title. */
export function listSection(locale: Locale, section: string): PageMeta[] {
  return listPageSlugs(locale)
    .filter((slug) => slug.length === 2 && slug[0] === section)
    .map((slug) => {
      const { data } = readMarkdown(path.join(pagesDir(locale), ...slug) + ".md", pageFrontmatter);
      return { ...data, slug };
    })
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title));
}

// ---------- News ----------

const newsDir = (locale: Locale) => path.join(CONTENT_DIR, locale, "news");

/** All articles, newest first. */
export function listNews(locale: Locale): NewsMeta[] {
  return listMarkdown(newsDir(locale))
    .map((slug) => ({ ...readMarkdown(path.join(newsDir(locale), slug + ".md"), newsFrontmatter).data, slug }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNews(locale: Locale, slug: string): NewsArticle | null {
  if (!SEGMENT.test(slug)) return null;
  const file = path.join(newsDir(locale), slug + ".md");
  if (!fs.existsSync(file)) return null;
  const { data, content } = readMarkdown(file, newsFrontmatter);
  return { ...data, slug, html: render(content) };
}

// ---------- Registrars ----------

export function getRegistrars(): Registrar[] {
  const file = path.join(CONTENT_DIR, "data", "registrars.json");
  const registrars = z.array(registrarSchema).parse(JSON.parse(fs.readFileSync(file, "utf8")));
  return registrars.sort((a, b) => a.name.localeCompare(b.name));
}

// ---------- Contact details ----------

const localized = z.object({ fr: z.string().min(1), en: z.string().min(1) });

export const contactSchema = z.object({
  email: z.email(),
  phones: z.array(z.string().regex(/^\+253( \d{2}){4}$/)).min(1),
  physicalAddress: localized,
  hours: localized,
});

export type ContactDetails = {
  email: string;
  phones: string[];
  physicalAddress: string;
  hours: string;
};

/** Registry contact details (content/data/contact.json), used by the footer and the contact page. */
export function getContact(locale: Locale): ContactDetails {
  const file = path.join(CONTENT_DIR, "data", "contact.json");
  const data = contactSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  return { ...data, physicalAddress: data.physicalAddress[locale], hours: data.hours[locale] };
}
