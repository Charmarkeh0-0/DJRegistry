import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getPage } from "@/lib/content";

const SLUG = ["registrars", "become-a-registrar"];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/registrars/become-a-registrar">): Promise<Metadata> {
  const page = getPage(requireLocale((await params).locale), SLUG);
  return page ? { title: page.title, description: page.description } : {};
}

type SectionCardProps = {
  number: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

function SectionCard({ number, title, intro, children }: SectionCardProps) {
  return (
    <section
      id={number}
      className="scroll-mt-28 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(6,38,83,0.06)] sm:p-8"
    >
      <div className="mb-6 flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F3FF] text-sm font-black text-[#07529A]">
          {number.replace("section-", "").padStart(2, "0")}
        </span>
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#062653] sm:text-2xl">
            {title}
          </h2>
          {intro && <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">{intro}</p>}
          <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#009B4D] via-[#009B4D] to-[#E23B3B]" />
        </div>
      </div>
      {children}
    </section>
  );
}

function DetailTile({
  label,
  title,
  body,
  emphasis = false,
}: {
  label: string;
  title: string;
  body: string;
  emphasis?: boolean;
}) {
  if (emphasis) {
    return (
      <div className="rounded-2xl border-2 border-[#009B4D] bg-[#EAF7F0] p-5 shadow-sm sm:col-span-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#07824A]">{label}</p>
        <h3 className="mt-2 text-lg font-extrabold text-[#062653]">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-700">{body}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#07824A]">{label}</p>
      <h3 className="mt-2 font-bold text-[#062653]">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{body}</p>
    </div>
  );
}

export default async function BecomeRegistrarPage({
  params,
}: PageProps<"/[locale]/registrars/become-a-registrar">) {
  const locale = requireLocale((await params).locale);
  const isFr = locale === "fr";
  const dict = getDictionary(locale);
  const page = getPage(locale, SLUG);
  if (!page) notFound();

  const t = isFr
    ? {
        eyebrow: "Programme d’accréditation .dj",
        heroNote: "Devenez partenaire du registre national .dj",
        contact: "Contacter NIC .dj",
        directory: "Voir les registrars",
        heroCard: "Cadre d’accréditation",
        heroCardTitle: "Une accréditation non exclusive",
        heroCardText: "L’autorisation est délivrée par le Registre et reste soumise à l’accord applicable ainsi qu’aux politiques du .dj.",
        heroTag1: "Registre .dj",
        heroTag2: "Djibouti",
        overview: "Le parcours en bref",
        overview1: "Conditions juridiques",
        overview2: "Intégration technique",
        overview3: "Conformité et sécurité",
        navTitle: "Dans cette page",
        nav: [
          ["section-01", "Conditions d’éligibilité"],
          ["section-02", "Périmètre des services"],
          ["section-03", "Exigences techniques"],
          ["section-04", "Données et confidentialité"],
          ["section-05", "Tarifs et paiements"],
          ["section-06", "Gestion des abus"],
          ["section-07", "Politiques et conformité"],
          ["section-08", "Durée et responsabilités"],
          ["section-09", "Étapes de candidature"],
        ],
        applyTitle: "Vous souhaitez rejoindre le réseau .dj ?",
        applyText: "Prenez contact avec le NIC .dj pour obtenir les instructions de candidature et les spécifications actuellement approuvées.",
        applyButton: "Faire une demande d’information",
        introTitle: "Le rôle du bureau d’enregistrement",
        introText: "Le bureau d’enregistrement est un partenaire autorisé par NIC .dj pour accompagner les particuliers, les entreprises et les institutions dans l’enregistrement et la gestion de leurs noms de domaine. Il assure les opérations prévues dans le cadre de son accréditation.",
        introNote: "Les bureaux d’enregistrement contribuent au développement de l’écosystème numérique national en offrant un service de proximité, une assistance aux titulaires et une gestion fiable des noms de domaine .dj.",
        eligibilityTitle: "Conditions d’éligibilité",
        eligibilityIntro: "L’accréditation est ouverte aux organisations disposant d’une existence juridique régulière, de capacités techniques adaptées, d’une situation financière satisfaisante et s’engageant à respecter les politiques du Registre. Une garantie financière ou un dépôt peut être demandé selon les conditions applicables.",
        icann: "Accréditation ICANN",
        icannBody: "Le candidat doit être officiellement accrédité par l’ICANN.",
        legal: "Existence juridique",
        legalBody: "L’organisation doit être légalement constituée et en situation régulière.",
        tech: "Capacité technique",
        techBody: "Elle doit pouvoir se connecter aux systèmes du Registre et assurer les opérations prévues.",
        solvency: "Solvabilité financière",
        solvencyBody: "La capacité financière de l’organisation fait partie des critères d’accréditation.",
        policy: "Acceptation des politiques",
        policyBody: "Le candidat doit accepter les politiques, règles et procédures applicables au registre .dj.",
        scopeTitle: "Opérations prévues",
        scopeIntro: "Le bureau d’enregistrement accompagne les titulaires dans les principales opérations relatives à leurs noms de domaine .dj.",
        scopeItems: ["Enregistrement de nouveaux noms de domaine .dj", "Renouvellement des noms de domaine", "Transfert, mise à jour et suppression lorsque ces opérations sont autorisées", "Assistance aux titulaires et communication de leurs droits et obligations"],
        scopeWarning: "Le bureau d’enregistrement ne peut pas se présenter comme le Registre, agir comme son mandataire, ni prendre des engagements de politique au nom du Registre.",
        techTitle: "Exigences techniques et intégration",
        techIntro: "L’intégration technique repose sur une connexion sécurisée aux systèmes du Registre et sur le respect des exigences opérationnelles et de sécurité applicables.",
        epp: "Interface EPP",
        eppBody: "Utilisation de l’interface EPP désignée par le Registre pour le provisionnement et la gestion des domaines.",
        ote: "Environnement de test",
        oteBody: "NIC .dj met à disposition la documentation technique EPP, un environnement de test opérationnel (OT\u0026E) ainsi que les informations relatives aux opérations de maintenance planifiées.",
        security: "Sécurité des systèmes",
        securityBody: "Les systèmes et identifiants doivent être protégés. La configuration DNS doit être correcte.",
        dnssec: "DNSSEC",
        dnssecBody: "La configuration DNS et la prise en charge de DNSSEC doivent respecter les spécifications techniques et les consignes de sécurité communiquées par NIC .dj.",
        dataTitle: "Données des titulaires et confidentialité",
        dataIntro: "La gestion des données des titulaires constitue une responsabilité essentielle du bureau d’enregistrement. Les informations collectées doivent être exactes, complètes et régulièrement mises à jour.",
        dataItems: ["Respect de la législation djiboutienne applicable à la protection des données personnelles.","Application des politiques WHOIS et RDAP du Registre.","Protection de la confidentialité des informations des titulaires.","Utilisation des données uniquement dans le cadre de la gestion des noms de domaine et des obligations légales.","Conservation sécurisée des dossiers d’enregistrement conformément aux obligations applicables."],
        feesTitle: "Tarifs d’enregistrement et de renouvellement",
        feesIntro: "Les frais de service des noms de domaine .dj sont établis selon la durée d’enregistrement ou de renouvellement choisie.",
        draftRate: "Frais de service",
        oneYear: "Enregistrement ou renouvellement pour une année",
        multiYear: "Enregistrement ou renouvellement pluriannuel",
        upTo3: "Jusqu’à 3 ans",
        perYear: "par an",
        premium: "Noms premium et réservés",
        premiumBody: "Les noms premium font l’objet d’une tarification particulière déterminée au cas par cas. Les noms réservés ne peuvent être enregistrés qu’après autorisation expresse du Registre.",
        paymentTitle: "Modalités de paiement",
        paymentItems: ["Le compte du bureau d’enregistrement fonctionne en mode prépayé ou selon une facturation postpayée autorisée par NIC .dj.","Les paiements sont effectués tous les six mois à compter de l’émission de la facture.","Un solde demeuré impayé pendant un an peut entraîner la suspension des services concernés.","Les frais ne sont pas remboursables, sauf notamment en cas de défaillance du système du Registre ou de facturation en double ou erronée imputable au Registre."],
        feeWarning: "Les frais sont indiqués hors taxes applicables. Les noms premium font l’objet d’une tarification spécifique. L’enregistrement des noms réservés nécessite l’autorisation expresse de NIC .dj.",
        abuseTitle: "Prévention et traitement des abus",
        abuseIntro: "NIC .dj met en œuvre une politique de prévention et de traitement des abus afin de préserver la sécurité, la stabilité et la réputation de l’espace de noms .dj.",
        abuseItems: ["Distribution de logiciels malveillants et activités liées aux botnets.","Hameçonnage, pharming et abus du système DNS.","Envoi de spam facilitant des activités abusives.","Fraude, escroquerie et usurpation d’identité.","Contenus ou activités contraires aux lois applicables.","Utilisation abusive des infrastructures d’hébergement ou des noms de domaine pour contourner les autorités compétentes."],
        reportTitle: "Signalement d’un abus",
        reportText: "Tout incident suspect concernant un nom de domaine .dj peut être signalé à abuse@djibtel.dj. Le signalement doit préciser le nom de domaine concerné, décrire les faits constatés et joindre les éléments utiles à leur analyse, tels que les URL, journaux techniques et captures d’écran.",
        measures: ["Envoi d’un avertissement au titulaire ou au bureau d’enregistrement.","Verrouillage du nom de domaine.","Suspension temporaire de la résolution DNS.","Suppression du nom de domaine lorsque les conditions applicables le justifient.","Transmission du dossier aux autorités compétentes."],
        abuseWarning: "En fonction de la gravité et de l’urgence de la situation, NIC .dj peut prendre les mesures techniques nécessaires pour protéger l’infrastructure et les utilisateurs. Les situations graves présentant un risque immédiat peuvent nécessiter une intervention sans préavis.",
        policiesTitle: "Politiques et conformité",
        policiesItems: ["Respect des règles de nommage des domaines.","Respect des critères d’éligibilité des titulaires.","Application de la politique relative aux noms réservés.","Respect de la politique relative aux noms internationalisés (IDN), lorsque cela est applicable.","Respect des règles de protection des données, de confidentialité et de gestion des abus."],
        policiesText: "Les bureaux d’enregistrement doivent appliquer les politiques en vigueur de NIC .dj, informer leurs clients de leurs obligations et contribuer au respect des règles applicables à l’extension nationale.",
        termTitle: "Durée, audit et responsabilités",
        termItems: ["Le Registre peut effectuer des audits de conformité après information préalable. Les manquements identifiés doivent être corrigés dans les délais communiqués.","L’extension .dj, les systèmes, les bases de données, les marques et les logos du Registre demeurent sa propriété. Leur utilisation doit être autorisée.","La durée, le renouvellement et les conditions de résiliation de l’accréditation sont définis dans l’accord conclu entre les parties.","Les relations contractuelles sont régies par le droit de la République de Djibouti et relèvent des juridictions compétentes de Djibouti."],
        stepsTitle: "Étapes générales de candidature",
        steps: ["Prendre contact avec NIC .dj pour exprimer votre intérêt et obtenir les instructions en vigueur.", "Présenter votre organisation et ses capacités juridiques, techniques et financières.", "Soumettre les informations demandées et répondre aux demandes de précisions.", "Valider les exigences EPP, DNS, sécurité et les politiques applicables avec le Registre.", "Finaliser l’accord d’accréditation et les étapes d’intégration communiquées par NIC .dj."],
        stepsNote: "Les formulaires, les pièces justificatives et les délais de traitement sont communiqués par NIC .dj dans le cadre de la procédure officielle de candidature.",
        finalNotice: "Cadre d’accréditation",
        finalText: "L’accréditation permet à une organisation autorisée de proposer des services d’enregistrement et de gestion des noms de domaine .dj. Les bureaux d’enregistrement sont tenus de respecter les politiques du Registre, les spécifications techniques et les conditions applicables à leur activité.",
        contactTitle: "Prêt à discuter de votre candidature ?",
        contactText: "L’équipe NIC .dj pourra vous communiquer la procédure et les spécifications approuvées.",
        contactButton: "Contacter NIC .dj",
      }
    : {
        eyebrow: ".dj Accreditation Programme",
        heroNote: "Become a partner of the national .dj registry",
        contact: "Contact NIC .dj",
        directory: "View registrars",
        heroCard: "Accreditation framework",
        heroCardTitle: "Non-exclusive accreditation",
        heroCardText: "Authorization is granted by the Registry and remains subject to the applicable agreement and .dj policies.",
        heroTag1: ".dj Registry",
        heroTag2: "Djibouti",
        overview: "The process at a glance",
        overview1: "Legal eligibility",
        overview2: "Technical onboarding",
        overview3: "Compliance and security",
        navTitle: "On this page",
        nav: [
          ["section-01", "Eligibility requirements"],
          ["section-02", "Scope of services"],
          ["section-03", "Technical requirements"],
          ["section-04", "Registrant data and privacy"],
          ["section-05", "Fees and payments"],
          ["section-06", "Abuse management"],
          ["section-07", "Policies and compliance"],
          ["section-08", "Term and responsibilities"],
          ["section-09", "Application steps"],
        ],
        applyTitle: "Interested in joining the .dj network?",
        applyText: "Contact NIC .dj to request the current application instructions and approved specifications.",
        applyButton: "Request information",
        introTitle: "The role of a registrar",
        introText: "A registrar is a partner authorized by NIC .dj to assist individuals, businesses and institutions with the registration and management of .dj domain names. It performs the operations covered by its accreditation.",
        introNote: "Accredited registrars contribute to the development of the national digital ecosystem by providing customer support, reliable domain management and accessible services to registrants.",
        eligibilityTitle: "Eligibility requirements",
        eligibilityIntro: "Accreditation is open to organizations that are legally established and in good standing, have appropriate technical capabilities, maintain financial solvency and undertake to comply with Registry policies. A financial guarantee or deposit may be required under the applicable conditions.",
        icann: "ICANN accreditation",
        icannBody: "The applicant must be officially accredited by ICANN.",
        legal: "Legal existence",
        legalBody: "The organization must be legally established and in good standing.",
        tech: "Technical capability",
        techBody: "It must be able to connect to Registry systems and perform the required operations.",
        solvency: "Financial solvency",
        solvencyBody: "The organization's financial standing is part of the accreditation criteria.",
        policy: "Acceptance of policies",
        policyBody: "The applicant must accept the policies, rules and procedures applicable to the .dj registry.",
        scopeTitle: "Services and authorized operations",
        scopeIntro: "Registrars assist registrants with the main operations relating to their .dj domain names.",
        scopeItems: ["Register new .dj domain names", "Renew domain names", "Transfer, update and delete domain names where authorized", "Support registrants and explain their rights and obligations"],
        scopeWarning: "A registrar may not hold itself out as the Registry, act as the Registry’s agent, or make policy commitments on the Registry’s behalf.",
        techTitle: "Technical requirements and onboarding",
        techIntro: "Technical onboarding relies on secure connectivity to Registry systems and compliance with applicable operational and security requirements.",
        epp: "EPP interface",
        eppBody: "Use the Registry-designated EPP interface for domain provisioning and management.",
        ote: "Testing environment",
        oteBody: "NIC .dj provides EPP technical documentation, an Operational Test and Evaluation environment (OT\u0026E), and information about scheduled maintenance.",
        security: "Systems security",
        securityBody: "Systems and credentials must be secured. DNS configuration must be correct.",
        dnssec: "DNSSEC",
        dnssecBody: "DNS configuration and DNSSEC support must comply with the technical specifications and security instructions communicated by NIC .dj.",
        dataTitle: "Registrant data and confidentiality",
        dataIntro: "Registrant data management is an essential responsibility of the registrar. Collected information must be accurate, complete and kept up to date.",
        dataItems: ["Compliance with applicable Djiboutian personal data protection law.","Application of Registry WHOIS and RDAP policies.","Protection of registrant information and confidentiality.","Use of data only for domain management and lawful purposes.","Secure retention of registration records in accordance with applicable obligations."],
        feesTitle: "Registration and renewal fees",
        feesIntro: "Service fees for .dj domain names are based on the selected registration or renewal period.",
        draftRate: "Service fee",
        oneYear: "One-year registration or renewal",
        multiYear: "Multi-year registration or renewal",
        upTo3: "Up to 3 years",
        perYear: "per year",
        premium: "Premium and reserved names",
        premiumBody: "Premium domain names are subject to specific pricing determined on a case-by-case basis. Reserved names may only be registered with the Registry’s express authorization.",
        paymentTitle: "Payment arrangements",
        paymentItems: ["The registrar account may operate on a prepaid basis or under a postpaid billing arrangement approved by NIC .dj.","Payments are made every six months from the date the invoice is issued.","Services may be suspended where an outstanding balance remains unpaid for one year.","Fees are non-refundable, except notably in cases of Registry system failure or duplicate or incorrect charges attributable to the Registry."],
        feeWarning: "Fees are exclusive of applicable taxes. Premium domain names are subject to specific pricing. Reserved names require the express authorization of NIC .dj.",
        abuseTitle: "Preventing and handling abuse",
        abuseIntro: "NIC .dj applies an abuse prevention and response policy to protect the security, stability and reputation of the .dj name space.",
        abuseItems: ["Malware distribution and botnet activity.","Phishing, pharming and DNS abuse.","Spam used to facilitate abusive activity.","Fraud, scams and identity theft.","Content or activities prohibited by applicable law.","Misuse of hosting infrastructure or domain names to evade competent authorities."],
        reportTitle: "Reporting domain abuse",
        reportText: "Suspected abuse involving a .dj domain name may be reported to abuse@djibtel.dj. Reports should identify the affected domain name, describe the observed activity and include supporting information such as URLs, technical logs or screenshots.",
        measures: ["Warning to the registrant or registrar.","Domain-name lock.","Temporary suspension of DNS resolution.","Domain-name deletion where applicable conditions are met.","Referral to competent authorities."],
        abuseWarning: "Depending on the severity and urgency of an incident, NIC .dj may take the technical measures necessary to protect its infrastructure and users. Serious incidents involving immediate risks may require action without prior notice.",
        policiesTitle: "Policies and compliance",
        policiesItems: ["Compliance with domain naming rules.","Compliance with registrant eligibility requirements.","Application of the Reserved Names Policy.","Compliance with the Internationalized Domain Names (IDN) Policy, where applicable.","Compliance with data protection, confidentiality and abuse management rules."],
        policiesText: "Registrars must apply the current NIC .dj policies, inform their customers of their obligations and contribute to compliance with the rules governing the national domain extension.",
        termTitle: "Term, audit and responsibilities",
        termItems: ["The Registry may conduct compliance audits following prior notice. Identified non-compliance must be remedied within the period communicated.","The .dj extension, Registry systems, databases, trademarks and logos remain the property of the Registry. Their use must be authorized.","The accreditation agreement sets out its duration, renewal and termination conditions.","The contractual relationship is governed by the laws of the Republic of Djibouti and falls under the jurisdiction of the competent courts of Djibouti."],
        stepsTitle: "General application steps",
        steps: ["Contact NIC .dj to express interest and request the current instructions.", "Present your organization and its legal, technical and financial capabilities.", "Submit the requested information and respond to requests for clarification.", "Validate EPP, DNS, security and applicable policy requirements with the Registry.", "Complete the accreditation agreement and onboarding steps communicated by NIC .dj."],
        stepsNote: "Application forms, supporting documents and processing timelines are communicated by NIC .dj through its official application procedure.",
        finalNotice: "Accreditation framework",
        finalText: "Accreditation enables an authorized organization to provide registration and management services for .dj domain names. Registrars must comply with Registry policies, technical specifications and the conditions applicable to their activities.",
        contactTitle: "Ready to discuss your application?",
        contactText: "The NIC .dj team can provide the procedure and approved specifications.",
        contactButton: "Contact NIC .dj",
      };

  const breadcrumbs = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.registrars, href: `/${locale}/registrars` },
    { label: page.title },
  ];

  return (
    <main className="min-h-screen bg-[#F3F7FB]">
      <section className="relative isolate overflow-hidden bg-[#061F49] text-white">
        <div aria-hidden="true" className="absolute -right-24 -top-36 size-[34rem] rounded-full border border-white/10 bg-[#0D4D83]/30 blur-[1px]" />
        <div aria-hidden="true" className="absolute -bottom-56 right-[22%] size-[30rem] rounded-full bg-[#009B4D]/20 blur-3xl" />
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:42px_42px]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10">
          <div className="mb-12 [&_a]:text-white/65 [&_a:hover]:text-white [&_nav]:text-white/65">
            <Breadcrumbs items={breadcrumbs} label={dict.nav.breadcrumb} />
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-emerald-200">
                <span className="size-2 rounded-full bg-emerald-300" />
                {t.eyebrow}
              </span>
              <h1 className="mt-6 max-w-4xl text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {page.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100 sm:text-xl">
                {t.heroNote}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100/75">{page.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/${locale}/contact`} className="inline-flex items-center gap-3 rounded-xl bg-[#009B4D] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/20 transition hover:-translate-y-0.5 hover:bg-[#087D43]">
                  {t.contact}<span aria-hidden="true">↗</span>
                </Link>
                <Link href={`/${locale}/registrars`} className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">
                  {t.directory}<span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[2rem] border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-[.18em] text-emerald-200">{t.heroCard}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">.dj</span>
                </div>
                <div className="mt-8 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 text-2xl font-black shadow-lg">.dj</div>
                <h2 className="mt-6 text-2xl font-extrabold">{t.heroCardTitle}</h2>
                <p className="mt-3 text-sm leading-7 text-blue-100/80">{t.heroCardText}</p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {[t.heroTag1, t.heroTag2].map((tag) => (
                    <div key={tag} className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 text-center text-xs font-semibold text-white/80">{tag}</div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-3xl bg-[#E13C3C]/70 blur-2xl" />
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-gradient-to-r from-[#00AEEF] via-[#009B4D] to-[#E23B3B]" />
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <section className="mb-10 grid gap-4 md:grid-cols-3">
          {[
            [ "01", t.overview1, t.eligibilityTitle ],
            [ "02", t.overview2, t.techTitle ],
            [ "03", t.overview3, t.abuseTitle ],
          ].map(([n, label, sub]) => (
            <div key={n} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#E9F3FE] text-sm font-black text-[#07529A]">{n}</span>
              <div><p className="font-bold text-[#062653]">{label}</p><p className="mt-1 text-xs text-slate-500">{sub}</p></div>
            </div>
          ))}
        </section>

        <section className="mb-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-white to-[#EDF5FF] p-6 shadow-sm sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#07824A]">{t.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#062653] sm:text-3xl">{t.introTitle}</h2>
          <p className="mt-4 max-w-5xl text-sm leading-8 text-slate-700 sm:text-base">{t.introText}</p>
          <p className="mt-4 rounded-xl border-l-4 border-amber-400 bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-950">{t.introNote}</p>
        </section>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="hidden text-sm font-extrabold uppercase tracking-[.12em] text-[#062653] lg:block">{t.navTitle}</h2>
              {/* Collapsible on phones to keep the page short; always visible on large screens. */}
              <details className="lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-extrabold uppercase tracking-[.12em] text-[#062653] [&::-webkit-details-marker]:hidden">
                  {t.navTitle}
                  <span aria-hidden="true" className="text-base">▾</span>
                </summary>
                <nav className="mt-4 space-y-1">
                  {t.nav.map(([id, label]) => (
                    <a key={id} href={`#${id}`} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-[#EDF5FF] hover:text-[#07529A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#009B4D] transition group-hover:scale-150" />{label}
                    </a>
                  ))}
                </nav>
              </details>
              <nav className="mt-4 hidden space-y-1 lg:block">
                {t.nav.map(([id, label]) => (
                  <a key={id} href={`#${id}`} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-[#EDF5FF] hover:text-[#07529A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#009B4D] transition group-hover:scale-150" />{label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="rounded-3xl bg-[#062653] p-5 text-white shadow-lg">
              <p className="text-sm font-extrabold">{t.applyTitle}</p>
              <p className="mt-2 text-xs leading-6 text-blue-100/75">{t.applyText}</p>
              <Link href={`/${locale}/contact`} className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#062653] transition hover:bg-emerald-100">{t.applyButton}</Link>
            </div>
          </aside>

          <div className="space-y-7">
            <SectionCard number="section-01" title={t.eligibilityTitle} intro={t.eligibilityIntro}>
              <div className="grid gap-4 sm:grid-cols-2">
                <DetailTile label="01" title={t.icann} body={t.icannBody} emphasis />
                <DetailTile label="02" title={t.legal} body={t.legalBody} />
                <DetailTile label="03" title={t.tech} body={t.techBody} />
                <DetailTile label="04" title={t.solvency} body={t.solvencyBody} />
                <DetailTile label="05" title={t.policy} body={t.policyBody} />
              </div>
            </SectionCard>

            <SectionCard number="section-02" title={t.scopeTitle} intro={t.scopeIntro}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.scopeItems.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl bg-[#F6F9FC] p-4 text-sm leading-7 text-slate-700">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-800">✓</span>{item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-7 text-rose-900">{t.scopeWarning}</p>
            </SectionCard>

            <SectionCard number="section-03" title={t.techTitle} intro={t.techIntro}>
              <div className="grid gap-4 sm:grid-cols-2">
                <DetailTile label="EPP" title={t.epp} body={t.eppBody} />
                <DetailTile label="OT&E" title={t.ote} body={t.oteBody} />
                <DetailTile label="SECURITY" title={t.security} body={t.securityBody} />
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-amber-800">DNSSEC</p>
                  <h3 className="mt-2 font-bold text-[#062653]">{t.dnssec}</h3>
                  <p className="mt-2 text-sm leading-7 text-amber-950/80">{t.dnssecBody}</p>
                </div>
              </div>
            </SectionCard>

            <SectionCard number="section-04" title={t.dataTitle} intro={t.dataIntro}>
              <ul className="space-y-3">
                {t.dataItems.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-700">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#009B4D]" />{item}
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard number="section-05" title={t.feesTitle} intro={t.feesIntro}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-[#062653] p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-200">{t.draftRate}</p>
                  <p className="mt-4 text-5xl font-black tracking-tight">45 <span className="text-2xl">USD</span></p>
                  <p className="mt-2 text-sm text-blue-100">{t.oneYear}</p>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-[#EAF7F0] p-6 text-[#062653]">
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-800">{t.draftRate}</p>
                  <p className="mt-4 text-5xl font-black tracking-tight">40 <span className="text-2xl">USD</span></p>
                  <p className="mt-2 text-sm font-semibold text-emerald-900">{t.perYear} · {t.upTo3}</p>
                  <p className="mt-1 text-xs text-slate-600">{t.multiYear}</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5">
                <h3 className="font-bold text-[#062653]">{t.premium}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{t.premiumBody}</p>
              </div>
              <div className="mt-5">
                <h3 className="font-bold text-[#062653]">{t.paymentTitle}</h3>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {t.paymentItems.map((item) => (
                    <li key={item} className="rounded-xl border border-slate-200 px-4 py-3 text-sm leading-7 text-slate-700">{item}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-950">{t.feeWarning}</p>
            </SectionCard>

            <SectionCard number="section-06" title={t.abuseTitle} intro={t.abuseIntro}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.abuseItems.map((item) => (
                  <li key={item} className="rounded-xl border border-slate-200 bg-[#F8FAFD] p-4 text-sm leading-7 text-slate-700">{item}</li>
                ))}
              </ul>
              <div className="mt-5 rounded-2xl bg-[#062653] p-5 text-white">
                <h3 className="font-bold">{t.reportTitle}</h3>
                <p className="mt-2 text-sm leading-7 text-blue-100/85">{t.reportText}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[.14em] text-emerald-200">{isFr ? "Mesures prévues par les projets" : "Measures listed in the drafts"}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.measures.map((item) => <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-white/90">{item}</span>)}
                </div>
              </div>
              <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-950">{t.abuseWarning}</p>
            </SectionCard>

            <SectionCard number="section-07" title={t.policiesTitle}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.policiesItems.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl bg-[#F6F9FC] px-4 py-3 text-sm leading-7 text-slate-700"><span className="text-[#009B4D]">✓</span>{item}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-7 text-slate-600">{t.policiesText}</p>
            </SectionCard>

            <SectionCard number="section-08" title={t.termTitle}>
              <ul className="space-y-3">
                {t.termItems.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm leading-7 text-slate-700"><span className="mt-1 text-[#07824A]">◆</span>{item}</li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard number="section-09" title={t.stepsTitle}>
              <ol className="relative space-y-4 before:absolute before:bottom-5 before:left-5 before:top-5 before:w-px before:bg-slate-200">
                {t.steps.map((item, index) => (
                  <li key={item} className="relative flex gap-4">
                    <span className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#009B4D] text-sm font-black text-white shadow">{index + 1}</span>
                    <p className="pt-1.5 text-sm leading-7 text-slate-700">{item}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 rounded-xl bg-[#EFF5FB] px-4 py-3 text-sm leading-7 text-slate-600">{t.stepsNote}</p>
            </SectionCard>

            <section className="rounded-3xl border border-amber-300 bg-amber-50 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-xl text-amber-800">!</span>
                <div>
                  <h2 className="text-lg font-extrabold text-amber-950">{t.finalNotice}</h2>
                  <p className="mt-2 text-sm leading-7 text-amber-950/85">{t.finalText}</p>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#062653] via-[#0A3B70] to-[#07529A] p-7 text-white shadow-xl sm:p-9">
              <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
                <div>
                  <h2 className="text-2xl font-extrabold">{t.contactTitle}</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-blue-100/80">{t.contactText}</p>
                </div>
                <Link href={`/${locale}/contact`} className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#062653] transition hover:bg-emerald-100">{t.contactButton}<span aria-hidden="true">↗</span></Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}