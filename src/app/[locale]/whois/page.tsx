import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon, CheckIcon, GlobeIcon, InfoIcon, SearchIcon, WarningIcon } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import type { Locale } from "@/i18n/config";
import { type Dictionary, getDictionary } from "@/i18n/dictionaries";
import { format, formatDate } from "@/i18n/format";
import { requireLocale } from "@/i18n/locale";
import type { DomainRecord } from "@/lib/registry";
import { type WhoisResponse, whoisLookup } from "@/lib/registry/service";

export async function generateMetadata({ params }: PageProps<"/[locale]/whois">): Promise<Metadata> {
  return { title: getDictionary(requireLocale((await params).locale)).whois.title };
}

// PLACEHOLDER: rate limiting (Nginx) and a captcha are still to be added (epic E-14).
export default async function WhoisPage({ params, searchParams }: PageProps<"/[locale]/whois">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.whois;
  const query = await searchParams;
  const domain = typeof query.domain === "string" ? query.domain : "";
  const response = domain.trim() ? await whoisLookup(domain) : null;

  return (
    <>
      <PageBanner
        title={dict.nav.whois}
        subtitle={t.intro}
        image="/images/banners/whois.jpeg"
        imagePosition="right center"
        placeholderLabel={dict.content.imagePlaceholder}
        extraBottom
      />

      <div className="relative mx-auto -mt-10 max-w-4xl px-4">
        <Form
          action={`/${locale}/whois`}
          className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-2 shadow-xl shadow-primary-900/10 sm:flex-row"
        >
          <label htmlFor="whois-domain" className="sr-only">
            {t.inputLabel}
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-line px-4 focus-within:ring-2 focus-within:ring-primary-600">
            <SearchIcon className="shrink-0 text-muted" />
            <input
              id="whois-domain"
              name="domain"
              type="text"
              defaultValue={domain}
              placeholder={t.placeholder}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent py-3 text-lg focus-visible:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-700 px-6 py-3 text-lg font-semibold text-white hover:bg-primary-900"
          >
            {t.button}
            <ArrowRightIcon />
          </button>
        </Form>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10">
        {response ? (
          <div aria-live="polite">
            <WhoisResult locale={locale} dict={dict} response={response} />
          </div>
        ) : (
          <section className="flex flex-col gap-6 rounded-2xl bg-primary-50 p-6 sm:flex-row sm:items-center">
            <GlobeIcon width={64} height={64} strokeWidth={1.25} className="shrink-0 text-primary-600" />
            <div>
              <h2 className="text-xl font-bold text-primary-900">{t.findTitle}</h2>
              <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {t.findItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-ink">
                    <CheckIcon className="mt-0.5 shrink-0 text-secondary-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </>
  );
}

function WhoisResult({ locale, dict, response }: { locale: Locale; dict: Dictionary; response: WhoisResponse }) {
  const t = dict.whois;

  if (!response.ok) {
    return (
      <p className="flex items-center gap-2 rounded-lg border border-danger p-4 text-danger">
        <WarningIcon className="shrink-0" />
        {dict.search.errors[response.error]}
      </p>
    );
  }

  const { query, record } = response;
  if (!record) {
    return (
      <div className="rounded-lg border border-line bg-surface p-5">
        <p className="font-semibold">{format(t.notRegistered, { domain: query.fqdn })}</p>
        <Link
          href={`/${locale}/search?q=${encodeURIComponent(query.label)}&zone=${encodeURIComponent(query.zone)}`}
          className="mt-2 inline-block text-primary-700 underline"
        >
          {t.checkAvailability}
        </Link>
      </div>
    );
  }

  return <RecordTable locale={locale} dict={dict} record={record} />;
}

function RecordTable({ locale, dict, record }: { locale: Locale; dict: Dictionary; record: DomainRecord }) {
  const t = dict.whois;
  const f = t.fields;
  const rows: [string, ReactNode][] = [
    [f.status, record.status.join(", ")],
    [f.registeredOn, formatDate(record.registeredAt, locale)],
    [f.expiresOn, formatDate(record.expiresAt, locale)],
    [f.updatedOn, formatDate(record.updatedAt, locale)],
    [
      f.registrar,
      <Link key="registrar" href={`/${locale}/registrars`} className="text-primary-700 underline">
        {record.registrar.name}
      </Link>,
    ],
    [f.holder, record.registrant.name ?? t.hiddenIndividual],
    [f.nameservers, record.nameservers.join(", ")],
    [f.dnssec, record.dnssec ? t.signed : t.unsigned],
  ];

  return (
    <section>
      <h2 className="text-xl font-semibold text-primary-900">{record.domain}</h2>
      <table className="mt-4 w-full border-collapse overflow-hidden rounded-lg border border-line text-left">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-b border-line last:border-0">
              <th scope="row" className="w-1/3 bg-surface px-4 py-3 align-top font-medium">
                {label}
              </th>
              <td className="px-4 py-3 break-words">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-4 flex items-start gap-2 text-sm text-muted">
        <InfoIcon className="mt-0.5 shrink-0" />
        <span>
          {t.privacyNote} {t.contactHolder}
        </span>
      </p>

      <details className="mt-6">
        <summary className="cursor-pointer text-sm font-semibold text-primary-700">{t.rawData}</summary>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-surface p-4 text-xs">{JSON.stringify(record, null, 2)}</pre>
      </details>
    </section>
  );
}
