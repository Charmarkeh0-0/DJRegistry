import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, FileTextIcon, MailIcon } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getPage, listSection } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/resources">): Promise<Metadata> {
  return { title: getDictionary(requireLocale((await params).locale)).pages.resources.title };
}

/**
 * Hub for policies and resources. Lists the Markdown pages of content/{locale}/pages/policies/
 * (documents) and resources/ (quick links), so a new file appears here automatically.
 */
export default async function ResourcesPage({ params }: PageProps<"/[locale]/resources">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.pages.resources;

  const documents = listSection(locale, "policies");
  const contact = getPage(locale, ["contact"]);
  const links = [
    ...listSection(locale, "resources").map((page) => ({ href: `/${locale}/${page.slug.join("/")}`, label: page.title })),
    ...(contact ? [{ href: `/${locale}/contact`, label: contact.title }] : []),
  ];

  return (
    <>
      <PageBanner
        title={t.title}
        subtitle={t.subtitle}
        image="/brand/ressources-politic-picture.jpeg"
        imagePosition="center 35%"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 lg:grid-cols-[1.6fr_1fr_1fr]">
        <section id="documents" aria-labelledby="documents-title" className="scroll-mt-4">
          <h2 id="documents-title" className="text-xl font-bold text-primary-900">
            {t.documentsTitle}
          </h2>
          <ul className="mt-4 divide-y divide-line">
            {documents.map((page) => (
              <li key={page.slug.join("/")}>
                <Link
                  href={`/${locale}/${page.slug.join("/")}`}
                  className="group flex items-start gap-3 py-3 hover:text-primary-700"
                >
                  <FileTextIcon className="mt-0.5 shrink-0 text-primary-600" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium group-hover:underline">{page.title}</span>
                    <span className="block text-sm text-muted">{page.description}</span>
                  </span>
                  <ArrowRightIcon className="mt-0.5 shrink-0 text-muted group-hover:text-primary-700" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="links-title" className="self-start rounded-2xl bg-primary-50 p-6">
          <h2 id="links-title" className="text-xl font-bold text-primary-900">
            {t.linksTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="flex items-center gap-3 text-ink hover:text-primary-700 hover:underline">
                  <FileTextIcon width={18} height={18} className="shrink-0 text-primary-600" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="newsletter-title" className="self-start rounded-2xl bg-secondary-50 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="newsletter-title" className="text-xl font-bold text-primary-900">
                {t.newsletterTitle}
              </h2>
              <p className="mt-1 text-sm text-ink">{t.newsletterText}</p>
            </div>
            <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary-700 text-white">
              <MailIcon width={24} height={24} />
            </span>
          </div>
          {/* PLACEHOLDER: the newsletter is not built yet; the form is disabled until it is. */}
          <form className="mt-4 flex flex-col gap-2" aria-describedby="newsletter-soon">
            <label htmlFor="newsletter-email" className="sr-only">
              {t.newsletterLabel}
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder={t.newsletterLabel}
              disabled
              className="rounded-lg border border-line bg-white px-3 py-2 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled
              className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-secondary-700 px-5 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t.newsletterButton}
              <ArrowRightIcon />
            </button>
            <p id="newsletter-soon" className="text-xs text-muted">
              {t.newsletterSoon}
            </p>
          </form>
        </section>
      </div>
    </>
  );
}
