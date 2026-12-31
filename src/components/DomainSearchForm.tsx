import Form from "next/form";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { defaultZone, type Zone, zones } from "@/lib/domain/zones";
import { SearchIcon } from "./Icons";

/**
 * Search bar used on the home page ("hero" style) and the search page ("default" style).
 * Submits to /[locale]/search?q=…&zone=…
 * The zone menu lists the open extensions; it is replaced by a fixed suffix if only one exists.
 */
export function DomainSearchForm({
  locale,
  dict,
  defaultQuery = "",
  zone = defaultZone,
  variant = "default",
  uppercaseDj = false,
}: {
  locale: Locale;
  dict: Dictionary;
  defaultQuery?: string;
  zone?: Zone;
  variant?: "default" | "hero";
  uppercaseDj?: boolean;
}) {
  const hero = variant === "hero";
  const display = (text: string) => (uppercaseDj ? text.replace(/\.dj\b/g, ".dj") : text);
  const singleZone = zones.length === 1;
  const zoneOptions = zones.map((z) => (
    <option key={z} value={z}>
      {display(`.${z}`)}
    </option>
  ));

  if (hero) {
    return (
      <Form
        action={`/${locale}/search`}
        role="search"
        className="flex w-full flex-wrap items-center gap-2 rounded-2xl bg-white p-2 shadow-lg ring-1 ring-line focus-within:ring-2 focus-within:ring-primary-600 sm:flex-nowrap sm:gap-0 sm:rounded-full sm:p-1.5"
      >
        <div className="flex min-w-0 flex-1 basis-full items-center sm:basis-0">
          <SearchIcon className="ml-2 shrink-0 text-muted sm:ml-3" />
          <label htmlFor="domain-query" className="sr-only">
            {dict.search.inputLabel}
          </label>
          <input
            id="domain-query"
            name="q"
            type="text"
            defaultValue={defaultQuery}
            placeholder={display(dict.home.searchPlaceholder)}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            // The whole bar shows the focus ring (focus-within), so the input's own outline is removed.
            className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base text-ink placeholder:text-muted focus-visible:outline-none sm:text-lg"
          />
        </div>
        {singleZone ? (
          <span
            aria-hidden="true"
            className="px-2 py-1.5 font-semibold text-ink sm:border-l sm:border-line sm:px-3 sm:py-2.5 sm:text-lg"
          >
            {display(`.${zones[0]}`)}
          </span>
        ) : (
          <>
            <label htmlFor="domain-zone" className="sr-only">
              {dict.search.zoneLabel}
            </label>
            <select
              id="domain-zone"
              name="zone"
              defaultValue={zone}
              className="min-w-0 rounded-lg border border-line bg-transparent px-2 py-2 font-semibold text-ink focus-visible:outline-none sm:rounded-none sm:border-0 sm:border-l sm:border-line sm:px-3 sm:py-2.5 sm:text-lg"
            >
              {zoneOptions}
            </select>
          </>
        )}
        <button
          type="submit"
          className="flex-1 rounded-full bg-primary-700 px-5 py-2.5 font-semibold text-white hover:bg-primary-900 sm:flex-none sm:px-8 sm:text-lg"
        >
          {dict.home.searchButton}
        </button>
      </Form>
    );
  }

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
      {!singleZone && (
        <>
          <label htmlFor="domain-zone" className="sr-only">
            {dict.search.zoneLabel}
          </label>
          <select
            id="domain-zone"
            name="zone"
            defaultValue={zone}
            className="rounded-lg border border-line bg-white px-3 py-3 text-lg text-ink"
          >
            {zoneOptions}
          </select>
        </>
      )}
      <button
        type="submit"
        className="rounded-lg bg-primary-700 px-6 py-3 text-lg font-semibold text-white hover:bg-primary-900"
      >
        {dict.search.button}
      </button>
    </Form>
  );
}
