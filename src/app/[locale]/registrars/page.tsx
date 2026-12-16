import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { countryName, format, languageName } from "@/i18n/format";
import { requireLocale } from "@/i18n/locale";
import { getRegistrars } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/registrars">): Promise<Metadata> {
  return { title: getDictionary(requireLocale((await params).locale)).registrars.title };
}

export default async function RegistrarsPage({ params, searchParams }: PageProps<"/[locale]/registrars">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.registrars;
  const query = await searchParams;
  const country = typeof query.country === "string" ? query.country : "";
  const text = typeof query.q === "string" ? query.q.trim().toLowerCase() : "";

  const all = getRegistrars();
  const countries = [...new Set(all.map((r) => r.country))].sort((a, b) =>
    countryName(a, locale).localeCompare(countryName(b, locale), locale),
  );
  const registrars = all.filter(
    (r) => (!country || r.country === country) && (!text || r.name.toLowerCase().includes(text)),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary-900">{t.title}</h1>
      <p className="mt-2 max-w-3xl text-muted">{t.intro}</p>

      <Form action={`/${locale}/registrars`} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <label htmlFor="registrar-country" className="text-sm font-medium">
            {t.filterCountry}
          </label>
          <select
            id="registrar-country"
            name="country"
            defaultValue={country}
            className="rounded-lg border border-line px-3 py-2"
          >
            <option value="">{t.allCountries}</option>
            {countries.map((code) => (
              <option key={code} value={code}>
                {countryName(code, locale)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="registrar-search" className="text-sm font-medium">
            {t.searchLabel}
          </label>
          <input
            id="registrar-search"
            name="q"
            type="search"
            defaultValue={typeof query.q === "string" ? query.q : ""}
            className="rounded-lg border border-line px-3 py-2"
          />
        </div>
        <button type="submit" className="rounded-lg bg-primary-700 px-5 py-2 font-semibold text-white hover:bg-primary-900">
          {t.filterButton}
        </button>
      </Form>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {format(t.count, { count: registrars.length })} · {t.orderNote}
      </p>

      {registrars.length === 0 ? (
        <p className="mt-6">{t.noResults}</p>
      ) : (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {registrars.map((r) => (
            <li key={r.id} className="rounded-lg border border-line p-5">
              <h2 className="text-lg font-semibold text-primary-900">{r.name}</h2>
              <p className="text-sm text-muted">{countryName(r.country, locale)}</p>
              <p className="mt-3 flex flex-wrap gap-2">
                {r.services.map((s) => (
                  <span key={s} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
                    {t.services[s]}
                  </span>
                ))}
              </p>
              <p className="mt-3 text-sm">
                {t.languagesLabel} {r.languages.map((l) => languageName(l, locale)).join(", ")}
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <a
                  href={r.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-primary-700 px-4 py-2 font-semibold text-white hover:bg-primary-900"
                >
                  {t.website} ↗
                </a>
                <a href={`mailto:${r.email}`} className="text-primary-700 underline">
                  {r.email}
                </a>
                <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="text-primary-700 underline">
                  {r.phone}
                </a>
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 rounded-lg bg-surface p-6">
        <h2 className="text-xl font-semibold text-primary-900">{t.becomeTitle}</h2>
        <Link
          href={`/${locale}/registrars/become-a-registrar`}
          className="mt-3 inline-block font-semibold text-primary-700 underline"
        >
          {t.becomeButton}
        </Link>
      </div>
    </div>
  );
}
