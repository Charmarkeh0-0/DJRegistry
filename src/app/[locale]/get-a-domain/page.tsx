import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/ContentPage";
import { ArrowRightIcon, CheckIcon, HeadsetIcon } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getPage } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/get-a-domain">): Promise<Metadata> {
  const page = getPage(requireLocale((await params).locale), ["get-a-domain"]);
  return page ? { title: page.title, description: page.description } : {};
}

/**
 * "Get a .dj" page: conditions, steps and help (texts in the dictionaries, `pages.getDomain`),
 * then the full text from content/{locale}/pages/get-a-domain.md.
 */
export default async function GetADomainPage({ params }: PageProps<"/[locale]/get-a-domain">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.pages.getDomain;
  const page = getPage(locale, ["get-a-domain"]);
  if (!page) notFound();

  const stepLinks = [`/${locale}/search`, `/${locale}/registrars`, `/${locale}/registrars`];

  return (
    <>
      <PageBanner
        title={dict.nav.getDomain}
        subtitle={t.subtitle}
        image="/images/banners/get-a-dj.jpeg"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.3fr_0.8fr]">
        <div>
          <h2 className="text-xl font-bold text-primary-900">{t.conditionsTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.conditions.map((condition) => (
              <li key={condition} className="flex items-start gap-2 text-ink">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary-500 text-white">
                  <CheckIcon width={14} height={14} strokeWidth={3} />
                </span>
                {condition}
              </li>
            ))}
          </ul>
          <Link
            href={`/${locale}/policies/registration-rules`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 font-semibold text-white hover:bg-primary-900"
          >
            {t.conditionsButton}
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="lg:border-l lg:border-line lg:pl-8">
          <h2 className="text-xl font-bold text-primary-900">{t.stepsTitle}</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-8">
            {t.steps.map((step, index) => (
              <li key={step} className="relative">
                {index > 0 && (
                  <ArrowRightIcon className="absolute top-1/2 -left-[1.625rem] hidden -translate-y-1/2 text-primary-600 sm:block" />
                )}
                <Link
                  href={stepLinks[index]}
                  className="flex h-full flex-col items-center gap-2 rounded-xl border border-line bg-white p-4 text-center text-sm font-medium text-ink shadow-sm hover:border-primary-600"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-full bg-primary-700 font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  {step}
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col items-center rounded-2xl bg-secondary-50 p-6 text-center ring-1 ring-secondary-500/30">
          <HeadsetIcon width={36} height={36} className="text-secondary-700" />
          <h2 className="mt-2 text-xl font-bold text-secondary-700">{t.helpTitle}</h2>
          <p className="mt-1 text-sm text-ink">{t.helpText}</p>
          <Link
            href={`/${locale}/contact`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary-700 px-5 py-2.5 font-semibold text-white hover:brightness-90"
          >
            {t.helpButton}
            <ArrowRightIcon />
          </Link>
        </div>
      </section>

      {/* Extra text from get-a-domain.md, shown only if the file has a body. */}
      {page.html.trim() && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-10">
            <MarkdownBody locale={locale} dict={dict} page={page} />
          </div>
        </section>
      )}
    </>
  );
}
