import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/ContactForm";
import { MarkdownBody } from "@/components/ContentPage";
import {
  ArrowRightIcon,
  ClockIcon,
  HeadsetIcon,
  HelpCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WarningIcon,
} from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getContact, getPage } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const page = getPage(requireLocale((await params).locale), ["contact"]);
  return page ? { title: page.title, description: page.description } : {};
}

/** "+253 21 35 72 48" → "tel:+25321357248" */
const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

/**
 * Contact page: "Contact us" intro, "How can we help?" cards, contact details and the form,
 * then the text from content/{locale}/pages/contact.md.
 * Contact details come from content/data/contact.json (shared with the footer).
 */
export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.contactPage;
  const page = getPage(locale, ["contact"]);
  if (!page) notFound();
  const contact = getContact(locale);

  const linkClass = "mt-3 inline-flex items-center gap-1.5 font-semibold text-primary-700 hover:underline";
  const helpCards: { key: string; Icon: typeof HeadsetIcon; title: string; text: string; link: ReactNode }[] = [
    {
      key: "support",
      Icon: HeadsetIcon,
      ...t.help.support,
      link: (
        <Link href={`/${locale}/login`} className={linkClass}>
          {t.help.support.link} <ArrowRightIcon width={16} height={16} />
        </Link>
      ),
    },
    {
      key: "general",
      Icon: MailIcon,
      ...t.help.general,
      link: (
        <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>
          {contact.email} <ArrowRightIcon width={16} height={16} />
        </a>
      ),
    },
    {
      key: "question",
      Icon: HelpCircleIcon,
      ...t.help.question,
      link: (
        <Link href={`/${locale}/resources/faq`} className={linkClass}>
          {t.help.question.link} <ArrowRightIcon width={16} height={16} />
        </Link>
      ),
    },
  ];

  const info: { key: string; Icon: typeof MailIcon; label: string; content: ReactNode }[] = [
    { key: "physical", Icon: MapPinIcon, label: t.physicalAddress, content: contact.physicalAddress },
    {
      key: "email",
      Icon: MailIcon,
      label: t.email,
      content: (
        <a href={`mailto:${contact.email}`} className="text-primary-700 hover:underline">
          {contact.email}
        </a>
      ),
    },
    {
      key: "phone",
      Icon: PhoneIcon,
      label: t.phone,
      content: contact.phones.map((phone) => (
        <a key={phone} href={telHref(phone)} className="block text-primary-700 hover:underline">
          {phone}
        </a>
      )),
    },
    { key: "hours", Icon: ClockIcon, label: t.hours, content: contact.hours },
    {
      key: "abuse",
      Icon: WarningIcon,
      label: t.abuseTitle,
      content: (
        <>
          {t.abuseText}{" "}
          <Link href={`/${locale}/policies/abuse`} className="text-primary-700 underline">
            {t.abuseLink}
          </Link>
        </>
      ),
    },
  ];

  return (
    <>
      <PageBanner
        title={page.title}
        subtitle={t.subtitle}
        image="/images/banners/about.jpeg"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      {/* Contact us + How can we help? */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-primary-900 sm:text-3xl">{t.introTitle}</h2>
          <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-secondary-500" />
          <p className="mt-4 text-lg text-ink">{t.intro}</p>
        </div>

        <h2 className="mt-12 text-2xl font-bold text-primary-900">{t.helpTitle}</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {helpCards.map(({ key, Icon, title, text, link }) => (
            <li key={key} className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary-50 text-primary-700">
                <Icon width={24} height={24} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-primary-900">{title}</h3>
              <p className="mt-1 flex-1 text-muted">{text}</p>
              <div>{link}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* Info + form */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-2xl font-bold text-primary-900">{t.infoTitle}</h2>
            <dl className="mt-6 space-y-5">
              {info.map(({ key, Icon, label, content }) => (
                <div key={key} className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-secondary-700 ring-1 ring-line">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-sm font-semibold uppercase tracking-wide text-muted">{label}</dt>
                    <dd className="mt-0.5 font-medium text-ink">{content}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
            <h2 className="mb-5 text-2xl font-bold text-primary-900">{t.form.title}</h2>
            <ContactForm locale={locale} t={t.form} email={contact.email} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <MarkdownBody locale={locale} dict={dict} page={page} />
      </section>
    </>
  );
}
