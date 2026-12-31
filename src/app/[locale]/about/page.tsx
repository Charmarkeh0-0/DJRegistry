import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/ContentPage";
import { ArrowRightIcon, CogIcon, HandshakeIcon, ShieldCheckIcon } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getPage } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const page = getPage(requireLocale((await params).locale), ["about"]);
  return page ? { title: page.title, description: page.description } : {};
}

/**
 * About page: short presentation and key points (texts in the dictionaries, `pages.about`),
 * then the full text from content/{locale}/pages/about.md.
 */
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.pages.about;
  const page = getPage(locale, ["about"]);
  if (!page) notFound();
  // Extra text from about.md, shown (with its "more" button) only if the file has a body.
  const hasDetails = page.html.trim() !== "";

  const cards = [
    { key: "mission", Icon: ShieldCheckIcon, iconClass: "bg-secondary-500 text-white", ...t.cards.mission },
    { key: "values", Icon: HandshakeIcon, iconClass: "bg-primary-50 text-primary-600", ...t.cards.values },
    { key: "actions", Icon: CogIcon, iconClass: "bg-primary-50 text-primary-600", ...t.cards.actions },
  ];

  return (
    <>
      <PageBanner
        title={page.title}
        subtitle={t.subtitle}
        image="/images/banners/about.jpeg"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      {/* Message from the Director General of Djibouti Telecom (texts: pages.about.director). */}
      <section aria-labelledby="director-title" className="bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.5fr_0.8fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-secondary-700">{t.director.label}</p>
            <h2 id="director-title" className="mt-3 text-2xl font-extrabold tracking-tight text-primary-900 sm:text-4xl">
              {t.director.title}
            </h2>
            <div aria-hidden="true" className="mt-5 h-1 w-20 rounded-full bg-secondary-500" />
            <figure className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <span aria-hidden="true" className="text-5xl font-bold leading-none text-secondary-500">
                “
              </span>
              <blockquote className="mt-2 text-base leading-8 text-ink">
                <p>{t.director.quote}</p>
              </blockquote>
              <figcaption className="mt-8 border-t border-line pt-6">
                <span className="block text-lg font-extrabold uppercase text-primary-900">{t.director.name}</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {t.director.role}
                </span>
              </figcaption>
            </figure>
          </div>
          {/* The photo is 275 px wide: shown at most at that size so it stays sharp. */}
          <div className="mx-auto w-full max-w-[275px]">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
              <Image
                src="/images/banners/mohamed-assoweh-bouh.webp"
                alt={t.director.photoAlt}
                width={275}
                height={278}
                sizes="275px"
                className="h-auto w-full object-cover"
              />
            </div>
            <div aria-hidden="true" className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-secondary-500" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[2fr_3fr] lg:items-center">
        <div>
          {t.intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-ink first:mt-0">
              {paragraph}
            </p>
          ))}
          {hasDetails && (
            <a
              href="#details"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 font-semibold text-white hover:bg-primary-900"
            >
              {t.more}
              <ArrowRightIcon />
            </a>
          )}
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {cards.map(({ key, Icon, iconClass, title, text }) => (
            <li
              key={key}
              className="flex flex-col items-center rounded-2xl border border-line bg-white p-6 text-center shadow-sm"
            >
              <span className={`flex size-16 items-center justify-center rounded-full ${iconClass}`}>
                <Icon width={32} height={32} />
              </span>
              <h2 className="mt-4 font-bold text-primary-900">{title}</h2>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {hasDetails && (
        <section id="details" className="scroll-mt-4 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-10">
            <MarkdownBody locale={locale} dict={dict} page={page} />
          </div>
        </section>
      )}
    </>
  );
}
