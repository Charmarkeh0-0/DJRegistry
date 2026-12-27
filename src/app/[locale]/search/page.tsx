import type { Metadata } from "next";
import Link from "next/link";
import { DomainSearchForm } from "@/components/DomainSearchForm";
import { ArrowRightIcon, CheckIcon, CrossIcon, InfoIcon, SearchIcon, WarningIcon } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import type { Locale } from "@/i18n/config";
import { type Dictionary, getDictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { requireLocale } from "@/i18n/locale";
import { defaultZone, isZone, zones } from "@/lib/domain/zones";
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

  const t = dict.search;

  return (
    <>
      <PageBanner
        title={t.title}
        subtitle={t.intro}
        image="/images/banners/get-a-dj.jpeg"
        placeholderLabel={dict.content.imagePlaceholder}
        extraBottom
      />

      {/* Search box overlapping the banner, as on the WHOIS page. */}
      <div className="relative mx-auto -mt-10 max-w-4xl px-4">
        <div className="rounded-2xl border border-line bg-white p-3 shadow-xl shadow-primary-900/10 sm:p-4">
          <DomainSearchForm
            locale={locale}
            dict={dict}
            defaultQuery={q}
            zone={response?.ok ? response.query.zone : zoneParam}
          />
          <p className="mt-2 px-1 text-sm text-muted">{t.rules}</p>
        </div>
      </div>

      {response && (
        <div className="mx-auto max-w-4xl px-4 pt-10" aria-live="polite">
          <SearchResult locale={locale} dict={dict} response={response} />
        </div>
      )}

      {/* Available extensions */}
      <section aria-labelledby="zones-title" className="mx-auto max-w-6xl px-4 pt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="zones-title" className="text-2xl font-bold text-primary-900">
            {t.zonesTitle}
          </h2>
          <Link href={`/${locale}/domains/extensions`} className="inline-flex items-center gap-1.5 font-semibold text-primary-700 hover:underline">
            {t.zonesLink} <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {zones.map((zone) => (
            <li key={zone} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <p className="text-2xl font-extrabold text-primary-700">.{zone}</p>
              <p className="mt-2 text-sm text-muted">{t.zones[zone.replace(/\.dj$/, "") as keyof typeof t.zones]}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works + tips */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-14 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="text-2xl font-bold text-primary-900">{t.stepsTitle}</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {t.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl bg-primary-50 p-5">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary-700 text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-bold text-primary-900">{step.title}</h3>
                <p className="mt-1 text-sm text-ink">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-primary-900">{t.tipsTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-ink">
                <CheckIcon className="mt-0.5 shrink-0 text-secondary-700" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col gap-6 rounded-2xl bg-primary-900 p-8 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">{t.ctaTitle}</h2>
            <p className="mt-1 text-white/85">{t.ctaText}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-white/80">
              <SearchIcon width={16} height={16} />
              {t.whoisText}{" "}
              <Link href={`/${locale}/whois`} className="font-semibold text-white underline">
                {t.whoisLink}
              </Link>
            </p>
          </div>
          <Link
            href={`/${locale}/registrars`}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-secondary-500 px-6 py-3 font-semibold text-white hover:bg-secondary-700 md:self-center"
          >
            {t.ctaButton} <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </>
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
