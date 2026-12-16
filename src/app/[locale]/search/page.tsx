import type { Metadata } from "next";
import Link from "next/link";
import { DomainSearchForm } from "@/components/DomainSearchForm";
import { CheckIcon, CrossIcon, InfoIcon, WarningIcon } from "@/components/Icons";
import type { Locale } from "@/i18n/config";
import { type Dictionary, getDictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { requireLocale } from "@/i18n/locale";
import { defaultZone, isZone } from "@/lib/domain/zones";
import type { AvailabilityResult } from "@/lib/registry";
import { type SearchResponse, searchDomain } from "@/lib/registry/service";

export async function generateMetadata({ params }: PageProps<"/[locale]/search">): Promise<Metadata> {
  return { title: getDictionary(requireLocale((await params).locale)).search.title };
}

export default async function SearchPage({ params, searchParams }: PageProps<"/[locale]/search">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const query = await searchParams;

  const q = typeof query.q === "string" ? query.q : "";
  const zoneParam = typeof query.zone === "string" && isZone(query.zone) ? query.zone : defaultZone;
  const response = q.trim() ? await searchDomain(q, zoneParam) : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary-900">{dict.search.title}</h1>
      <p className="mt-2 text-muted">{dict.search.intro}</p>
      <div className="mt-6">
        <DomainSearchForm
          locale={locale}
          dict={dict}
          defaultQuery={q}
          zone={response?.ok ? response.query.zone : zoneParam}
        />
      </div>
      {response && (
        <div className="mt-8" aria-live="polite">
          <SearchResult locale={locale} dict={dict} response={response} />
        </div>
      )}
    </div>
  );
}

function SearchResult({ locale, dict, response }: { locale: Locale; dict: Dictionary; response: SearchResponse }) {
  const t = dict.search;

  if (!response.ok) {
    return (
      <div className="rounded-lg border border-danger p-5">
        <h2 className="flex items-center gap-2 font-semibold text-danger">
          <WarningIcon />
          {t.invalidTitle}
        </h2>
        <p className="mt-2">{t.errors[response.error]}</p>
        <p className="mt-1 text-sm text-muted">{t.rules}</p>
      </div>
    );
  }

  const { result, alternatives } = response;
  const domain = result.domain;

  return (
    <>
      {result.status === "available" && (
        <div className="rounded-lg border border-secondary-700 bg-secondary-50 p-5">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-secondary-700">
            <CheckIcon />
            {format(t.available, { domain })}
          </h2>
          <p className="mt-2">{t.availableText}</p>
          <Link
            href={`/${locale}/registrars`}
            className="mt-4 inline-block rounded-lg bg-primary-700 px-5 py-2 font-semibold text-white hover:bg-primary-900"
          >
            {t.chooseRegistrar}
          </Link>
        </div>
      )}

      {result.status === "registered" && (
        <div className="rounded-lg border border-danger p-5">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-danger">
            <CrossIcon />
            {format(t.registered, { domain })}
          </h2>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            <Link
              href={`/${locale}/whois?domain=${encodeURIComponent(domain)}`}
              className="font-semibold text-primary-700 underline"
            >
              {t.seeWhois}
            </Link>
            <span>
              {t.disputesText}{" "}
              <Link href={`/${locale}/policies/dispute-resolution`} className="text-primary-700 underline">
                {t.disputesLink}
              </Link>
            </span>
          </p>
        </div>
      )}

      {result.status === "reserved" && (
        <div className="rounded-lg border border-line bg-surface p-5">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
            <WarningIcon />
            {format(t.reserved, { domain })}
          </h2>
          <p className="mt-2">{t.reservedText}</p>
          <Link href={`/${locale}/policies/registration-rules`} className="mt-2 inline-block text-primary-700 underline">
            {t.reservedLink}
          </Link>
        </div>
      )}

      {alternatives.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-primary-900">{t.otherOptions}</h2>
          <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
            {alternatives.map((alt) => (
              <Alternative key={alt.domain} locale={locale} dict={dict} result={alt} />
            ))}
          </ul>
        </section>
      )}

      <p className="mt-6 flex items-start gap-2 text-sm text-muted">
        <InfoIcon className="mt-0.5 shrink-0" />
        {t.priceNote}
      </p>
    </>
  );
}

function Alternative({ locale, dict, result }: { locale: Locale; dict: Dictionary; result: AvailabilityResult }) {
  const t = dict.search;
  return (
    <li className="flex items-center justify-between gap-4 px-4 py-3">
      <span className="font-medium">{result.domain}</span>
      {result.status === "available" ? (
        <span className="flex items-center gap-1 text-secondary-700">
          <CheckIcon /> {t.statusAvailable}
        </span>
      ) : (
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-danger">
            <CrossIcon /> {result.status === "registered" ? t.statusRegistered : t.statusReserved}
          </span>
          {result.status === "registered" && (
            <Link
              href={`/${locale}/whois?domain=${encodeURIComponent(result.domain)}`}
              className="text-sm text-primary-700 underline"
            >
              {dict.nav.whois}
            </Link>
          )}
        </span>
      )}
    </li>
  );
}
