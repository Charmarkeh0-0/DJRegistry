import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { ArrowRightIcon, GlobeIcon, LockIcon, MailIcon, PhoneIcon, ShieldCheckIcon, UserIcon } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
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
    <>
      <PageBanner
        title={dict.nav.registrars}
        subtitle={t.subtitle}
        image="/images/banners/registrars.jpeg"
        imagePosition="center 45%"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-ink">{t.intro}</p>
          <Link
            href={`/${locale}/registrars/become-a-registrar`}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border-2 border-primary-700 px-5 py-2 font-semibold text-primary-700 hover:bg-primary-50 sm:self-auto"
          >
            {t.procedureButton}
            <ArrowRightIcon />
          </Link>
        </div>

        <section
          aria-labelledby="portal-title"
          className="mt-8 grid overflow-hidden rounded-2xl bg-primary-900 text-white md:grid-cols-[3fr_2fr]"
        >
          <div className="flex gap-5 p-8">
            <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white/10">
              <LockIcon width={28} height={28} />
            </span>
            <div>
              <h2 id="portal-title" className="text-2xl font-bold">
                {t.portalTitle}
              </h2>
              <p className="mt-2 text-white/85">{t.portalText}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/login`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-primary-900 hover:bg-primary-50"
                >
                  <UserIcon width={18} height={18} />
                  {t.portalButton}
                </Link>
                <Link
                  href={`/${locale}/registrars/become-a-registrar`}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-5 py-2 font-semibold hover:bg-white/10"
                >
                  {t.procedureButton}
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/15 bg-primary-700/40 p-8 md:border-t-0 md:border-l">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/70">{t.portalLinksTitle}</h3>
            <ul className="mt-3 space-y-2">
              {[
                { href: `/${locale}/resources/documentation`, label: t.portalLinks.documentation },
                { href: `/${locale}/resources`, label: t.portalLinks.policies },
                { href: `/${locale}/contact`, label: t.portalLinks.contact },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex items-center gap-2 hover:underline">
                    <ArrowRightIcon width={16} height={16} className="shrink-0 text-secondary-500" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="self-start rounded-full bg-primary-900 px-5 py-2 font-bold text-white">{t.listTitle}</h2>

          <Form action={`/${locale}/registrars`} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <label htmlFor="registrar-country" className="text-sm font-medium">
                {t.filterCountry}
              </label>
              <select
                id="registrar-country"
                name="country"
                defaultValue={country}
                className="rounded-lg border border-line bg-white px-3 py-2"
              >
                <option value="">{t.allCountries}</option>
                {countries.map((code) => (
                  <option key={code} value={code}>
                    {countryName(code, locale)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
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
            <button
              type="submit"
              className="rounded-lg bg-primary-700 px-5 py-2 font-semibold text-white hover:bg-primary-900"
            >
              {t.filterButton}
            </button>
          </Form>
        </div>

        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {format(t.count, { count: registrars.length })} · {t.orderNote}
        </p>

        {registrars.length === 0 ? (
          <p className="mt-6">{t.noResults}</p>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {registrars.map((r) => (
              <li key={r.id} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  {/* PLACEHOLDER: registrar logos to be added to registrars.json. */}
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 font-bold text-primary-700"
                  >
                    {initials(r.name)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-primary-900">{r.name}</h3>
                    <p className="text-xs text-muted">{countryName(r.country, locale)}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm">
                  <li className="flex items-center gap-2">
                    <GlobeIcon width={16} height={16} className="shrink-0 text-muted" />
                    <a href={r.website} target="_blank" rel="noopener noreferrer" className="truncate hover:text-primary-700 hover:underline">
                      {r.website.replace(/^https?:\/\//, "")}
                      <span className="sr-only"> ({t.website})</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <MailIcon width={16} height={16} className="shrink-0 text-muted" />
                    <a href={`mailto:${r.email}`} className="truncate hover:text-primary-700 hover:underline">
                      {r.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <PhoneIcon width={16} height={16} className="shrink-0 text-muted" />
                    <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="hover:text-primary-700 hover:underline">
                      {r.phone}
                    </a>
                  </li>
                </ul>

                <p className="mt-3 text-xs text-muted">
                  {r.services.map((s) => t.services[s]).join(" · ")}
                  <br />
                  {t.languagesLabel} {r.languages.map((l) => languageName(l, locale)).join(", ")}
                </p>

                <p className="mt-auto pt-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary-50 px-2.5 py-1 text-xs font-semibold text-secondary-700">
                    <ShieldCheckIcon width={14} height={14} />
                    {t.accredited}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

/** "Registrar Example 1" → "RE". */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
