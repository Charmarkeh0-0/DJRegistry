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
        imagePosition="70% 55%"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[2fr_3fr] lg:items-center">
        <div>
          {t.intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-ink first:mt-0">
              {paragraph}
            </p>
          ))}
          <a
            href="#details"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 font-semibold text-white hover:bg-primary-900"
          >
            {t.more}
            <ArrowRightIcon />
          </a>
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

      <section id="details" className="scroll-mt-4 border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <MarkdownBody locale={locale} dict={dict} page={page} />
        </div>
      </section>

      <section className="border-t border-line bg-slate-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.5fr_0.8fr] lg:gap-16">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-secondary-600">
              {locale === "fr" ? "Message institutionnel" : "Institutional message"}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary-900 sm:text-4xl">
              {locale === "fr"
                ? "Le mot du Directeur Général"
                : "A message from the Director General"}
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-secondary-500" />

            <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <span className="text-5xl font-bold leading-none text-secondary-500" aria-hidden="true">
                “
              </span>

              <p className="mt-2 text-base leading-8 text-slate-700">
                {locale === "fr"
                  ? "La modernité et la qualité des équipements de télécommunication dont la République de Djibouti s'est dotée, lui confèrent le statut de plaque tournante de la région dans le domaine des télécommunications. En effet, cette performance place le secteur des télécoms djiboutien au premier rang des systèmes africains tant par sa capacité d'accueil que par sa puissance d'interconnexion. L'évolution du réseau a notamment favorisé le développement du commerce, des banques et d'une manière générale des services liés au transport."
                  : "The modernity and quality of the telecommunications equipment developed by the Republic of Djibouti have made the country a regional hub in the telecommunications sector. This performance places Djibouti's telecommunications sector among the leading systems in Africa, both in terms of capacity and interconnection capabilities. The development of the network has notably supported the growth of trade, banking and, more broadly, transport-related services."}
              </p>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-lg font-extrabold uppercase text-primary-900">
                  MOHAMED ASSOWEH BOUH
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {locale === "fr"
                    ? "Directeur Général de Djibouti Telecom"
                    : "Director General of Djibouti Telecom"}
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
              <Image
                src="/images/banners/mohamed-assoweh-bouh.webp"
                alt="Mohamed Assoweh Bouh, Directeur Général de Djibouti Telecom"
                width={600}
                height={750}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-secondary-500" />
          </div>
        </div>
      </section>
    </>
  );
}
