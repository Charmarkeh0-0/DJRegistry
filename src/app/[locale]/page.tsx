import Image from "next/image";
import Link from "next/link";
import { DomainSearchForm } from "@/components/DomainSearchForm";
import { ArrowRightIcon } from "@/components/Icons";
import { NetworkBackdrop, NetworkHub } from "@/components/NetworkBackdrop";
import { NewsCard } from "@/components/NewsCard";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { listNews } from "@/lib/content";

/** Upper-case .dj in visible homepage copy. */
function up(text: string): string {
  return text.replace(/\.dj\b/g, ".DJ");
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const home = dict.home;
  const news = listNews(locale).slice(0, 3);

  // "NIC .dj" → "NIC" in blue, ".DJ" in green on the home hero.
  const [brandFirst, ...brandRestWords] = dict.site.name.split(" ");
  const brandRest = brandRestWords.join(" ").replace(/\.dj$/i, ".DJ");

  const cards = [
    { ...home.cards.getDomain, href: `/${locale}/get-a-domain` },
    { ...home.cards.registrars, href: `/${locale}/registrars` },
    { ...home.cards.policies, href: `/${locale}/resources#documents` },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-linear-to-br from-white via-primary-50/60 to-primary-50">
        {/* Decorative background: a network with travelling packets, two drifting colour glows, a wave. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {/* Fainter on the left, behind the text. */}
          <NetworkBackdrop className="absolute inset-0 h-full w-full mask-[linear-gradient(to_right,rgb(0_0_0/0.35),black_65%)]" />
          <div className="absolute -top-32 right-[-10%] size-[34rem] rounded-full bg-primary-500/25 blur-3xl motion-safe:animate-drift" />
          <div className="absolute -bottom-40 left-[-8%] size-[28rem] rounded-full bg-secondary-500/20 blur-3xl motion-safe:animate-drift [animation-delay:-9s]" />
          <svg className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0 80C240 30 480 30 720 70s480 50 720 0v50H0Z" fill="var(--color-primary-600)" opacity="0.08" />
            <path d="M0 100c300-40 560-30 820 0s420 20 620-10v30H0Z" fill="var(--color-secondary-500)" opacity="0.12" />
          </svg>
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-20 pt-12 sm:pb-24 sm:pt-16 lg:grid-cols-[3fr_2fr]">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight motion-safe:animate-fade-up sm:text-6xl lg:text-7xl">
              <span className="text-primary-900">{brandFirst}</span>{" "}
              <span className="bg-linear-to-r from-secondary-500 to-secondary-700 bg-clip-text text-transparent">
                {brandRest}
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-2xl font-bold text-primary-900 motion-safe:animate-fade-up motion-safe:[animation-delay:120ms] sm:text-3xl">
              {up(home.heroTitle)}
            </p>
            <p className="mt-2 max-w-2xl text-lg text-ink motion-safe:animate-fade-up motion-safe:[animation-delay:220ms] sm:text-xl">
              {up(home.heroSubtitle)}
            </p>
            <div aria-hidden="true" className="mt-5 flex h-1 w-28 overflow-hidden rounded-full">
              <span className="w-2/3 bg-primary-600" />
              <span className="flex-1 bg-secondary-500" />
            </div>
            <div className="mt-8 w-full motion-safe:animate-fade-up motion-safe:[animation-delay:320ms] lg:max-w-xl">
              <DomainSearchForm locale={locale} dict={dict} variant="hero" uppercaseDj />
            </div>
          </div>

          {/* The .dj logo at the centre of a slowly turning network hub; decorative, the brand name is in the heading. */}
          <div aria-hidden="true" className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-full lg:max-w-md">
            <div className="absolute inset-[8%] rounded-full bg-linear-to-br from-primary-500/40 to-secondary-500/40 blur-2xl motion-safe:animate-halo" />
            <NetworkHub className="absolute inset-0 h-full w-full motion-safe:animate-spin-slow" />
            {/* The logo is a transparent PNG: no disc behind it, only a shadow that follows its outline. */}
            <div className="absolute inset-[8%] flex items-center justify-center p-[4%] drop-shadow-xl">
              <Image
                src="/images/logos/nic-dj-new.png"
                alt=""
                width={1352}
                height={1163}
                sizes="(min-width: 1024px) 420px, 320px"
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-10">
          <div className="group relative aspect-video overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/banners/nicdj-hero-background.png"
              alt=""
              fill
              sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div>
            <div aria-hidden="true" className="h-1 w-12 rounded-full bg-secondary-500" />
            <h2 className="mt-3 text-2xl font-bold text-primary-900 sm:text-3xl">{up(home.about.title)}</h2>
            <p className="mt-3 text-lg text-ink">{up(home.about.text)}</p>
            <Link
              href={`/${locale}/about`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-900 px-5 py-2.5 font-semibold text-white hover:bg-primary-700"
            >
              {up(home.about.button)}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.href}
            className="rounded-2xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-600 hover:shadow-xl hover:shadow-primary-900/10"
          >
            <h2 className="text-xl font-semibold text-primary-900">{up(card.title)}</h2>
            <p className="mt-2 text-muted">{up(card.text)}</p>
            <Link
              href={card.href}
              className="mt-4 inline-flex items-center gap-1 font-semibold text-primary-700 hover:text-primary-900"
            >
              {up(card.link)}
              <ArrowRightIcon />
            </Link>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-2xl font-bold text-primary-900">{up(home.latestNews)}</h2>
          <Link href={`/${locale}/news`} className="font-semibold text-primary-700 hover:text-primary-900">
            {up(home.allNews)}
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {news.map((item) => (
            <NewsCard key={item.slug} locale={locale} dict={dict} item={item} uppercaseDj />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start gap-4 rounded-lg bg-primary-700 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-bold">{up(home.registrarCtaTitle)}</h2>
            <p className="mt-1 text-white/85">{up(home.registrarCtaText)}</p>
          </div>
          <Link
            href={`/${locale}/registrars/become-a-registrar`}
            className="rounded-lg bg-white px-5 py-3 font-semibold text-primary-700 hover:bg-primary-50"
          >
            {up(home.registrarCtaButton)}
          </Link>
        </div>
      </section>
    </>
  );
}
