import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

/** For pages and layouts: returns the locale from the URL, or shows the 404 page. */
export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
