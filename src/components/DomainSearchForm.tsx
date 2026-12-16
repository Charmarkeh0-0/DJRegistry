import Form from "next/form";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { defaultZone, type Zone, zones } from "@/lib/domain/zones";

/** Search bar used on the home page and the search page. Submits to /[locale]/search?q=…&zone=… */
export function DomainSearchForm({
  locale,
  dict,
  defaultQuery = "",
  zone = defaultZone,
}: {
  locale: Locale;
  dict: Dictionary;
  defaultQuery?: string;
  zone?: Zone;
}) {
  return (
    <Form action={`/${locale}/search`} role="search" className="flex w-full flex-col gap-2 sm:flex-row">
      <label htmlFor="domain-query" className="sr-only">
        {dict.search.inputLabel}
      </label>
      <input
        id="domain-query"
        name="q"
        type="text"
        defaultValue={defaultQuery}
        placeholder={dict.search.placeholder}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        className="min-w-0 flex-1 rounded-lg border border-line bg-white px-4 py-3 text-lg text-ink placeholder:text-muted"
      />
      <label htmlFor="domain-zone" className="sr-only">
        {dict.search.zoneLabel}
      </label>
      <select
        id="domain-zone"
        name="zone"
        defaultValue={zone}
        className="rounded-lg border border-line bg-white px-3 py-3 text-lg text-ink"
      >
        {zones.map((z) => (
          <option key={z} value={z}>
            .{z}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-lg bg-primary-700 px-6 py-3 text-lg font-semibold text-white hover:bg-primary-900"
      >
        {dict.search.button}
      </button>
    </Form>
  );
}
