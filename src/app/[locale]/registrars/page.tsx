import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import {
  ArrowRightIcon,
  GlobeIcon,
  LockIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
} from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary } from "@/i18n/dictionaries";
import { countryName, format, languageName } from "@/i18n/format";
import { requireLocale } from "@/i18n/locale";
import { getRegistrars } from "@/lib/content";

const serviceKeys = ["hosting", "email", "ssl", "dnssec"] as const;
type RegistrarService = (typeof serviceKeys)[number];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/registrars">): Promise<Metadata> {
  return {
    title: getDictionary(requireLocale((await params).locale)).registrars.title,
  };
}

export default async function RegistrarsPage({
  params,
  searchParams,
}: PageProps<"/[locale]/registrars">) {
  const locale = requireLocale((await params).locale);
  const isFrench = locale === "fr";
  const dict = getDictionary(locale);
  const t = dict.registrars;
  const query = await searchParams;

  const country = typeof query.country === "string" ? query.country : "";
  const text = typeof query.q === "string" ? query.q.trim().toLowerCase() : "";
  const rawService = typeof query.service === "string" ? query.service : "";

  const service: RegistrarService | "" = serviceKeys.includes(
    rawService as RegistrarService,
  )
    ? (rawService as RegistrarService)
    : "";

  const all = getRegistrars();

  const countries = [...new Set(all.map((r) => r.country))].sort((a, b) =>
    countryName(a, locale).localeCompare(countryName(b, locale), locale),
  );

  const registrars = all.filter((r) => {
    const matchesCountry = !country || r.country === country;
    const matchesText =
      !text ||
      r.name.toLowerCase().includes(text) ||
      r.website.toLowerCase().includes(text);
    const matchesService = !service || r.services.includes(service);

    return matchesCountry && matchesText && matchesService;
  });

  const serviceOptions = [
    { value: "hosting", label: t.services.hosting },
    { value: "email", label: t.services.email },
    { value: "ssl", label: t.services.ssl },
    { value: "dnssec", label: t.services.dnssec },
  ];

  const introText = isFrench
    ? "Les bureaux d'enregistrement accrédités par NIC .DJ sont les partenaires autorisés à proposer l'enregistrement et la gestion des noms de domaine sous l'extension nationale .DJ. Ils accompagnent les particuliers, les entreprises et les institutions dans leurs démarches numériques."
    : "Registrars accredited by NIC .DJ are authorized partners providing registration and management services for domain names under the national .DJ extension. They support individuals, businesses and institutions in building their online presence.";

  const demoNote = isFrench
    ? "Données de démonstration — à remplacer avant publication."
    : "Demonstration data — replace before publication.";

  return (
    <>
      <PageBanner
        title={dict.nav.registrars}
        subtitle={t.subtitle}
        image="/images/banners/registrars.jpeg"
        imagePosition="center 45%"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <main className="bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          {/* INTRODUCTION */}
          <section className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                {isFrench ? "Réseau officiel NIC .DJ" : "NIC .DJ official network"}
              </p>

              <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-primary-900 sm:text-4xl">
                {isFrench
                  ? "Trouvez votre bureau d'enregistrement .DJ"
                  : "Find your .DJ domain registrar"}
              </h2>

              <p className="mt-5 max-w-3xl text-base leading-8 text-ink">
                {introText}
              </p>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                {isFrench
                  ? "Consultez l'annuaire, comparez les services proposés et contactez directement le partenaire de votre choix."
                  : "Browse the directory, compare available services and contact the partner of your choice directly."}
              </p>

              <Link
                href={`/${locale}/registrars/become-a-registrar`}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-primary-900"
              >
                {isFrench ? "Devenir registrar accrédité" : "Become an accredited registrar"}
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#062653] p-7 text-white shadow-xl">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-white/10">
                <GlobeIcon width={30} height={30} />
              </div>

              <h3 className="mt-5 text-2xl font-bold">
                {isFrench ? "L'écosystème .DJ" : "The .DJ ecosystem"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-200">
                {isFrench
                  ? "NIC .DJ coordonne le registre national. Les bureaux d'enregistrement accrédités accompagnent les clients dans leurs démarches."
                  : "NIC .DJ coordinates the national registry. Accredited registrars assist customers with their domain registration needs."}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <p className="text-xl font-extrabold text-emerald-300">.DJ</p>
                  <p className="mt-1 text-xs text-slate-200">
                    {isFrench ? "Domaine national" : "National domain"}
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <p className="text-xl font-extrabold text-sky-300">DNS</p>
                  <p className="mt-1 text-xs text-slate-200">
                    {isFrench ? "Services numériques" : "Digital services"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: "🌐",
                title: isFrench ? "Enregistrement .DJ" : ".DJ registration",
                text: isFrench
                  ? "Trouvez un partenaire pour enregistrer et renouveler votre nom de domaine."
                  : "Find a partner to register and renew your domain name.",
              },
              {
                icon: "🛡️",
                title: isFrench ? "Sécurité et fiabilité" : "Security and reliability",
                text: isFrench
                  ? "Identifiez les prestataires proposant des services DNSSEC et SSL."
                  : "Identify providers offering DNSSEC and SSL services.",
              },
              {
                icon: "🤝",
                title: isFrench ? "Accompagnement" : "Professional support",
                text: isFrench
                  ? "Contactez directement les bureaux d'enregistrement pour vos démarches."
                  : "Contact registrars directly for assistance with your domain.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                <h3 className="mt-4 text-lg font-bold text-primary-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {item.text}
                </p>
              </article>
            ))}
          </section>

          {/* REGISTRAR PORTAL */}
          <section
            aria-labelledby="portal-title"
            className="mt-12 grid overflow-hidden rounded-3xl bg-[#062653] text-white shadow-lg md:grid-cols-[3fr_2fr]"
          >
            <div className="flex gap-5 p-7 sm:p-9">
              <span
                aria-hidden="true"
                className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10"
              >
                <LockIcon width={28} height={28} />
              </span>

              <div>
                <h2 id="portal-title" className="text-2xl font-bold">
                  {t.portalTitle}
                </h2>

                <p className="mt-3 max-w-xl leading-7 text-slate-200">
                  {t.portalText}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/${locale}/login`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-primary-900 transition hover:bg-emerald-100"
                  >
                    <UserIcon width={18} height={18} />
                    {t.portalButton}
                  </Link>

                  <Link
                    href={`/${locale}/registrars/become-a-registrar`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    {t.procedureButton}
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-white/15 bg-[#0B3673] p-7 sm:p-9 md:border-l md:border-t-0">
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-200">
                {t.portalLinksTitle}
              </h3>

              <ul className="mt-5 space-y-4 text-sm text-white">
                {[
                  {
                    href: `/${locale}/resources/documentation`,
                    label: t.portalLinks.documentation,
                  },
                  {
                    href: `/${locale}/resources`,
                    label: t.portalLinks.policies,
                  },
                  {
                    href: `/${locale}/contact`,
                    label: t.portalLinks.contact,
                  },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 transition hover:translate-x-1 hover:text-emerald-300"
                    >
                      <ArrowRightIcon width={16} height={16} className="text-emerald-400" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* DIRECTORY */}
          <section id="annuaire" className="mt-16 scroll-mt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                  {isFrench ? "Annuaire officiel" : "Official directory"}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-primary-900">
                  {t.listTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
                  {isFrench
                    ? "Recherchez les bureaux d'enregistrement et consultez les informations disponibles."
                    : "Search for registrars and review their available information."}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-900 shadow-sm sm:self-auto">
                <ShieldCheckIcon width={17} height={17} />
                {isFrench ? "Annuaire .DJ" : ".DJ directory"}
              </span>
            </div>

            <Form
              action={`/${locale}/registrars`}
              className="mt-7 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]"
            >
              <div className="flex flex-col gap-2">
                <label htmlFor="registrar-search" className="text-sm font-semibold text-primary-900">
                  {t.searchLabel}
                </label>
                <input
                  id="registrar-search"
                  name="q"
                  type="search"
                  defaultValue={typeof query.q === "string" ? query.q : ""}
                  placeholder={isFrench ? "Nom du registrar ou site web" : "Registrar name or website"}
                  className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-primary-600 focus:bg-white focus:ring-2 focus:ring-primary-100"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="registrar-country" className="text-sm font-semibold text-primary-900">
                  {t.filterCountry}
                </label>
                <select
                  id="registrar-country"
                  name="country"
                  defaultValue={country}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">{t.allCountries}</option>
                  {countries.map((code) => (
                    <option key={code} value={code}>
                      {countryName(code, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="registrar-service" className="text-sm font-semibold text-primary-900">
                  {isFrench ? "Service proposé" : "Available service"}
                </label>
                <select
                  id="registrar-service"
                  name="service"
                  defaultValue={service}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">
                    {isFrench ? "Tous les services" : "All services"}
                  </option>
                  {serviceOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary-700 px-6 py-3 font-semibold text-white transition hover:bg-primary-900"
                >
                  {t.filterButton}
                </button>
                {(country || text || service) && (
                  <Link
                    href={`/${locale}/registrars`}
                    className="rounded-xl border border-slate-200 px-4 py-3 font-semibold text-primary-900 hover:bg-slate-50"
                    aria-label={isFrench ? "Effacer les filtres" : "Clear filters"}
                    title={isFrench ? "Effacer les filtres" : "Clear filters"}
                  >
                    ×
                  </Link>
                )}
              </div>
            </Form>

            <div className="mt-5 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite">
                <strong className="text-primary-900">
                  {format(t.count, { count: registrars.length })}
                </strong>
                {" · "}
                {t.orderNote}
              </p>
              <p>
                {isFrench
                  ? "Les informations sont fournies par les bureaux d'enregistrement."
                  : "Information is provided by the registrars."}
              </p>
            </div>

            {registrars.length === 0 ? (
              <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                <span className="text-4xl" aria-hidden="true">🔎</span>
                <h3 className="mt-4 text-xl font-bold text-primary-900">
                  {t.noResults}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {isFrench
                    ? "Essayez de modifier votre recherche ou vos filtres."
                    : "Try changing your search or filters."}
                </p>
                <Link
                  href={`/${locale}/registrars`}
                  className="mt-5 inline-flex rounded-full bg-primary-700 px-5 py-2.5 font-semibold text-white hover:bg-primary-900"
                >
                  {isFrench ? "Afficher tous les résultats" : "Show all results"}
                </Link>
              </div>
            ) : (
              <ul className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {registrars.map((r) => {
                  const isDemo =
                    r.name.toLowerCase().includes("example") ||
                    r.website.includes(".example.com") ||
                    r.email.includes(".example.com");

                  return (
                    <li
                      key={r.id}
                      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 font-bold text-primary-700"
                          >
                            {initials(r.name)}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-bold leading-6 text-primary-900">
                              {r.name}
                            </h3>
                            <p className="mt-1 text-xs text-muted">
                              {countryName(r.country, locale)}
                            </p>
                          </div>
                        </div>

                        <span
                          className={
                            isDemo
                              ? "shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800"
                              : "shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800"
                          }
                        >
                          {isDemo
                            ? (isFrench ? "Démo" : "Demo")
                            : t.accredited}
                        </span>
                      </div>

                      {isDemo && (
                        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
                          {demoNote}
                        </p>
                      )}

                      <div className="mt-5 space-y-3 text-sm">
                        <div className="flex min-w-0 items-center gap-2">
                          <GlobeIcon width={16} height={16} className="shrink-0 text-primary-500" />
                          {isDemo ? (
                            <span className="truncate text-slate-600">
                              {r.website.replace(/^https?:\/\//, "")}
                            </span>
                          ) : (
                            <a
                              href={r.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate text-slate-700 hover:text-primary-700 hover:underline"
                            >
                              {r.website.replace(/^https?:\/\//, "")}
                            </a>
                          )}
                        </div>

                        <div className="flex min-w-0 items-center gap-2">
                          <MailIcon width={16} height={16} className="shrink-0 text-primary-500" />
                          {isDemo ? (
                            <span className="truncate text-slate-600">{r.email}</span>
                          ) : (
                            <a
                              href={`mailto:${r.email}`}
                              className="truncate text-slate-700 hover:text-primary-700 hover:underline"
                            >
                              {r.email}
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <PhoneIcon width={16} height={16} className="shrink-0 text-primary-500" />
                          <span className="text-slate-700">{r.phone}</span>
                        </div>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          {isFrench ? "Services proposés" : "Available services"}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {r.services.map((key) => (
                            <span
                              key={key}
                              className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-primary-800"
                            >
                              {t.services[key]}
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 text-xs leading-5 text-muted">
                          {t.languagesLabel}{" "}
                          {r.languages.map((language) => languageName(language, locale)).join(", ")}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-slate-600">
                        <ShieldCheckIcon
                          width={15}
                          height={15}
                          className={isDemo ? "text-amber-600" : "text-emerald-600"}
                        />
                        {isDemo
                          ? (isFrench ? "Fiche de démonstration" : "Demo listing")
                          : t.accredited}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* WHY CHOOSE AN ACCREDITED REGISTRAR */}
          <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                {isFrench ? "Un réseau de partenaires" : "A partner network"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-primary-900">
                {isFrench
                  ? "Pourquoi choisir un registrar accrédité ?"
                  : "Why choose an accredited registrar?"}
              </h2>
              <p className="mt-3 leading-7 text-muted">
                {isFrench
                  ? "Un bureau d'enregistrement est votre interlocuteur pour les démarches liées à votre nom de domaine .DJ."
                  : "A registrar is your point of contact for services and operations related to your .DJ domain name."}
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: "🤝",
                  title: isFrench ? "Accompagnement" : "Support",
                  text: isFrench
                    ? "Un interlocuteur pour vos opérations et vos questions relatives au domaine."
                    : "A contact for your domain operations and questions.",
                },
                {
                  icon: "🔐",
                  title: isFrench ? "Services spécialisés" : "Specialized services",
                  text: isFrench
                    ? "Des services complémentaires selon les offres de chaque prestataire."
                    : "Additional services depending on each provider's offering.",
                },
                {
                  icon: "🌐",
                  title: isFrench ? "Identité numérique" : "Digital identity",
                  text: isFrench
                    ? "Développez votre présence en ligne avec une adresse en .DJ."
                    : "Build your online presence with a .DJ domain name.",
                },
              ].map((item) => (
                <article key={item.title} className="rounded-2xl bg-[#F5F8FC] p-6">
                  <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                  <h3 className="mt-4 font-bold text-primary-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* BECOME A REGISTRAR */}
          <section className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-[#062653] to-[#0B4786] p-8 text-white shadow-lg sm:p-10">
            <div className="grid items-center gap-7 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
                  {isFrench ? "Partenariat professionnel" : "Professional partnership"}
                </p>
                <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  {isFrench
                    ? "Devenir registrar accrédité NIC .DJ"
                    : "Become a NIC .DJ accredited registrar"}
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-slate-200">
                  {isFrench
                    ? "Vous êtes un hébergeur, un fournisseur de services Internet ou une entreprise numérique ? Découvrez la procédure et les conditions d'accréditation."
                    : "Are you a hosting provider, Internet service provider or digital company? Discover the accreditation process and requirements."}
                </p>
              </div>

              <Link
                href={`/${locale}/registrars/become-a-registrar`}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 font-bold text-primary-900 transition hover:bg-emerald-100"
              >
                {isFrench ? "Découvrir la procédure" : "View the procedure"}
                <ArrowRightIcon />
              </Link>
            </div>
          </section>

          {/* SUPPORT */}
          <section className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-primary-900">
                {isFrench ? "Besoin d'assistance ?" : "Need assistance?"}
              </h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                {isFrench
                  ? "Contactez l'équipe NIC .DJ pour toute question concernant le registre et les registrars."
                  : "Contact the NIC .DJ team with questions about the registry and registrars."}
              </p>
            </div>

            <Link
              href={`/${locale}/contact`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-primary-700 px-5 py-3 font-semibold text-primary-800 transition hover:bg-primary-50"
            >
              {isFrench ? "Contacter NIC .DJ" : "Contact NIC .DJ"}
              <ArrowRightIcon />
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}

/** "Registrar Example 1" → "RE". */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}