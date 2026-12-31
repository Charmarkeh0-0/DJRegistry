import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  GlobeIcon,
  LockIcon,
  UserIcon,
} from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/registrars">): Promise<Metadata> {
  return {
    title: getDictionary(requireLocale((await params).locale)).registrars.title,
  };
}

export default async function RegistrarsPage({
  params,
}: PageProps<"/[locale]/registrars">) {
  const locale = requireLocale((await params).locale);
  const isFrench = locale === "fr";
  const dict = getDictionary(locale);
  const t = dict.registrars;

  const introText = isFrench
    ? "Les bureaux d'enregistrement accrédités par NIC .dj sont les partenaires autorisés à proposer l'enregistrement et la gestion des noms de domaine sous l'extension nationale .dj. Ils accompagnent les particuliers, les entreprises et les institutions dans leurs démarches numériques."
    : "Registrars accredited by NIC .dj are authorized partners providing registration and management services for domain names under the national .dj extension. They support individuals, businesses and institutions in building their online presence.";

  return (
    <>
      <PageBanner
        title={dict.nav.registrars}
        subtitle={t.subtitle}
        image="/images/banners/registrars.jpeg"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <main className="bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          {/* INTRODUCTION */}
          <section className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                {isFrench ? "Réseau officiel NIC .dj" : "NIC .dj official network"}
              </p>

              <h2 className="mt-3 max-w-3xl text-2xl font-extrabold tracking-tight text-primary-900 sm:text-4xl">
                {isFrench
                  ? "Trouvez votre bureau d'enregistrement .dj"
                  : "Find your .dj domain registrar"}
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

            <div className="rounded-3xl bg-[#062653] p-6 text-white shadow-xl sm:p-7">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-white/10">
                <GlobeIcon width={30} height={30} />
              </div>

              <h3 className="mt-5 text-2xl font-bold">
                {isFrench ? "L'écosystème .dj" : "The .dj ecosystem"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-200">
                {isFrench
                  ? "NIC .dj coordonne le registre national. Les bureaux d'enregistrement accrédités accompagnent les clients dans leurs démarches."
                  : "NIC .dj coordinates the national registry. Accredited registrars assist customers with their domain registration needs."}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <p className="text-xl font-extrabold text-emerald-300">.dj</p>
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
                title: isFrench ? "Enregistrement .dj" : ".dj registration",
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
            <div className="flex flex-col gap-4 p-6 min-[480px]:flex-row sm:p-9">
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

            <div className="border-t border-white/15 bg-[#0B3673] p-6 sm:p-9 md:border-l md:border-t-0">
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
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
              <span className="text-4xl" aria-hidden="true">📋</span>
              <h2 className="mt-4 text-xl font-bold text-primary-900">
                {isFrench ? "Annuaire en préparation" : "Directory coming soon"}
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-muted">
                {isFrench
                  ? "La liste des bureaux d'enregistrement accrédités sera publiée ici prochainement. En attendant, consultez la procédure d'accréditation ou contactez NIC .dj."
                  : "The list of accredited registrars will be published here soon. In the meantime, see the accreditation procedure or contact NIC .dj."}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/${locale}/registrars/become-a-registrar`}
                  className="inline-flex rounded-full bg-primary-700 px-5 py-2.5 font-semibold text-white hover:bg-primary-900"
                >
                  {isFrench ? "Devenir registrar accrédité" : "Become an accredited registrar"}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex rounded-full border border-primary-700 px-5 py-2.5 font-semibold text-primary-800 hover:bg-primary-50"
                >
                  {isFrench ? "Contacter NIC .dj" : "Contact NIC .dj"}
                </Link>
              </div>
            </div>
          </section>

          {/* WHY CHOOSE AN ACCREDITED REGISTRAR */}
          <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                {isFrench ? "Un réseau de partenaires" : "A partner network"}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-primary-900 sm:text-3xl">
                {isFrench
                  ? "Pourquoi choisir un registrar accrédité ?"
                  : "Why choose an accredited registrar?"}
              </h2>
              <p className="mt-3 leading-7 text-muted">
                {isFrench
                  ? "Un bureau d'enregistrement est votre interlocuteur pour les démarches liées à votre nom de domaine .dj."
                  : "A registrar is your point of contact for services and operations related to your .dj domain name."}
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
                    ? "Développez votre présence en ligne avec une adresse en .dj."
                    : "Build your online presence with a .dj domain name.",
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
                    ? "Devenir registrar accrédité NIC .dj"
                    : "Become a NIC .dj accredited registrar"}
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
                  ? "Contactez l'équipe NIC .dj pour toute question concernant le registre et les registrars."
                  : "Contact the NIC .dj team with questions about the registry and registrars."}
              </p>
            </div>

            <Link
              href={`/${locale}/contact`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-primary-700 px-5 py-3 font-semibold text-primary-800 transition hover:bg-primary-50"
            >
              {isFrench ? "Contacter NIC .dj" : "Contact NIC .dj"}
              <ArrowRightIcon />
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}

