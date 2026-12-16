import Link from "next/link";
import { DomainSearchForm } from "@/components/DomainSearchForm";
import { ArrowRightIcon } from "@/components/Icons";
import { NewsCard } from "@/components/NewsCard";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { listNews } from "@/lib/content";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const home = dict.home;
  const news = listNews(locale).slice(0, 3);

  const cards = [
    { ...home.cards.getDomain, href: `/${locale}/get-a-domain` },
    { ...home.cards.registrars, href: `/${locale}/registrars` },
    { ...home.cards.policies, href: `/${locale}/policies/naming-charter` },
  ];

  return (
    <>
      <section className="bg-primary-50">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-20">
          <h1 className="text-3xl font-bold text-primary-900 sm:text-5xl">{home.heroTitle}</h1>
          <p className="mt-4 text-lg text-muted sm:text-xl">{home.heroSubtitle}</p>
          <div className="mt-8">
            <DomainSearchForm locale={locale} dict={dict} />
          </div>
          <p className="mt-4">
            <Link href={`/${locale}/whois`} className="text-primary-700 underline hover:text-primary-900">
              {home.whoisHint}
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {cards.map((card) => (
          <div key={card.href} className="rounded-lg border border-line p-6">
            <h2 className="text-xl font-semibold text-primary-900">{card.title}</h2>
            <p className="mt-2 text-muted">{card.text}</p>
            <Link
              href={card.href}
              className="mt-4 inline-flex items-center gap-1 font-semibold text-primary-700 hover:text-primary-900"
            >
              {card.link}
              <ArrowRightIcon />
            </Link>
          </div>
        ))}
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold text-primary-900">{home.whyTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {Object.entries(home.why).map(([key, item]) => (
              <div key={key} className="border-l-4 border-secondary-500 pl-4">
                <h3 className="font-semibold text-primary-900">{item.title}</h3>
                <p className="mt-1 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-bold text-primary-900">{home.latestNews}</h2>
          <Link href={`/${locale}/news`} className="font-semibold text-primary-700 hover:text-primary-900">
            {home.allNews}
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {news.map((item) => (
            <NewsCard key={item.slug} locale={locale} dict={dict} item={item} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start gap-4 rounded-lg bg-primary-700 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">{home.registrarCtaTitle}</h2>
            <p className="mt-1 text-white/85">{home.registrarCtaText}</p>
          </div>
          <Link
            href={`/${locale}/registrars/become-a-registrar`}
            className="rounded-lg bg-white px-5 py-3 font-semibold text-primary-700 hover:bg-primary-50"
          >
            {home.registrarCtaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
