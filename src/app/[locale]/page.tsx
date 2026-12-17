import Image from "next/image";
import Link from "next/link";
import { DomainSearchForm } from "@/components/DomainSearchForm";
import { ArrowRightIcon, BuildingIcon, CalendarIcon, GlobeIcon } from "@/components/Icons";
import { NewsCard } from "@/components/NewsCard";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { listNews } from "@/lib/content";
import { homeStats } from "@/lib/stats";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const home = dict.home;
  const news = listNews(locale).slice(0, 3);

  // "NIC Djibouti" → "NIC" in blue, "Djibouti" in green.
  const [brandFirst, ...brandRestWords] = dict.site.name.split(" ");
  const brandRest = brandRestWords.join(" ");

  const number = new Intl.NumberFormat(locale);
  const stats = [
    { key: "domains", Icon: GlobeIcon, value: number.format(homeStats.domains), label: home.stats.domains },
    { key: "registrars", Icon: BuildingIcon, value: number.format(homeStats.registrars), label: home.stats.registrars },
    { key: "years", Icon: CalendarIcon, value: number.format(homeStats.years), label: home.stats.years },
  ];

  const cards = [
    { ...home.cards.getDomain, href: `/${locale}/get-a-domain` },
    { ...home.cards.registrars, href: `/${locale}/registrars` },
    { ...home.cards.policies, href: `/${locale}/policies/naming-charter` },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden">
        {/* Decorative background: Djibouti port and flag. */}
        <Image
          src="/brand/hero-wallpaper.png"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="-z-20 object-cover object-[70%_center]"
        />
        {/*
          White fade that keeps the text readable while the photo stays visible behind the stats:
          top-to-bottom on small screens, left-to-right on large screens.
        */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-white/90 via-white/80 via-55% to-white/10 lg:bg-linear-to-r lg:from-white/95 lg:via-white/60 lg:via-35% lg:to-transparent lg:to-60%"
        />

        <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:pb-16 sm:pt-16">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            <span className="text-primary-900">{brandFirst}</span>{" "}
            <span className="text-secondary-500">{brandRest}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-2xl font-bold text-primary-900 sm:text-3xl">{home.heroTitle}</p>
          <p className="mt-2 max-w-2xl text-lg text-ink sm:text-xl">{home.heroSubtitle}</p>
          <div aria-hidden="true" className="mt-5 flex h-1 w-28 overflow-hidden rounded-full">
            <span className="w-2/3 bg-primary-600" />
            <span className="flex-1 bg-secondary-500" />
          </div>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:max-w-xl">
              <DomainSearchForm locale={locale} dict={dict} variant="hero" />
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:max-w-lg">
              {stats.map(({ key, Icon, value, label }) => (
                <li
                  key={key}
                  // Frosted glass: translucent tinted background, blur of the photo behind, light border.
                  className="flex flex-col gap-2 rounded-2xl border border-white/60 bg-linear-to-br from-white/30 via-primary-900/20 to-primary-900/40 p-3 text-white shadow-lg shadow-primary-900/20 backdrop-blur-md backdrop-saturate-150 [text-shadow:0_1px_3px_rgb(1_33_80/0.7)] sm:flex-row sm:items-center"
                >
                  <Icon width={30} height={30} className="shrink-0" />
                  <div>
                    <p className="text-xl font-bold leading-tight sm:text-2xl">+{value}</p>
                    <p className="text-xs leading-snug text-white/90">{label}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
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
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-10">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/brand/about-picture.jpg"
              alt=""
              fill
              sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <div aria-hidden="true" className="h-1 w-12 rounded-full bg-secondary-500" />
            <h2 className="mt-3 text-2xl font-bold text-primary-900 sm:text-3xl">{home.about.title}</h2>
            <p className="mt-3 text-lg text-ink">{home.about.text}</p>
            <Link
              href={`/${locale}/about`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-900 px-5 py-2.5 font-semibold text-white hover:bg-primary-700"
            >
              {home.about.button}
              <ArrowRightIcon />
            </Link>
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
