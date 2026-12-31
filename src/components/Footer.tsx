import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getContact } from "@/lib/content";
import { DjiboutiMap } from "./DjiboutiMap";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

/** "+253 21 35 72 48" → "tel:+25321357248" */
const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const contact = getContact(locale);
  const contactItems = [
    { key: "address", Icon: MapPinIcon, label: f.address, lines: [{ text: contact.physicalAddress }] },
    {
      key: "phone",
      Icon: PhoneIcon,
      label: f.phone,
      lines: contact.phones.map((phone) => ({ text: phone, href: telHref(phone) })),
    },
    { key: "email", Icon: MailIcon, label: f.email, lines: [{ text: contact.email, href: `mailto:${contact.email}` }] },
  ];
  const columns = [
    {
      title: f.domainTitle,
      links: [
        { href: "/get-a-domain", label: f.howItWorks },
        { href: "/resources", label: f.policies },
        { href: "/whois", label: dict.nav.whois },
      ],
    },
    {
      title: f.registrarsTitle,
      links: [
        { href: "/registrars", label: f.directory },
        { href: "/registrars/become-a-registrar", label: f.becomeRegistrar },
        { href: "/resources/documentation", label: f.documentation },
      ],
    },
    {
      title: f.helpTitle,
      links: [
        { href: "/resources/faq", label: f.faq },
        { href: "/contact", label: f.contact },
        { href: "/policies/abuse", label: f.reportAbuse },
        { href: "/news", label: dict.nav.news },
      ],
    },
  ];

  return (
    <footer className="relative isolate mt-16 overflow-hidden bg-primary-900 text-white">
      <div className="relative mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:pr-72">
        {/* Map of Djibouti: its own space on large screens, hidden on phones where the footer is already dense. */}
        <DjiboutiMap className="pointer-events-none absolute right-0 top-1/2 -z-10 hidden w-48 -translate-y-1/2 opacity-30 sm:block lg:w-64 lg:opacity-100" />
        <div>
          {/* Compact contact details, as on kenic.or.ke. Data: content/data/contact.json. */}
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">{f.contactTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {contactItems.map(({ key, Icon, label, lines }) => (
              <li key={key} className="flex items-start gap-2">
                <Icon width={16} height={16} className="mt-0.5 shrink-0 text-secondary-500" />
                <span className="sr-only">{label}</span>
                <span className="min-w-0">
                  {lines.map((line) =>
                    "href" in line && line.href ? (
                      <a key={line.text} href={line.href} className="block break-words hover:underline">
                        {line.text}
                      </a>
                    ) : (
                      <span key={line.text} className="block">
                        {line.text}
                      </span>
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70">{column.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${link.href}`} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm md:flex-row md:items-center md:justify-between md:gap-4">
          <div>
            <p className="font-bold">{dict.site.name}</p>
            <p className="text-white/80">{f.slogan}</p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-white/90 md:divide-x md:divide-white/30 md:gap-x-0 [&>li]:md:px-4">
            <li><Link href={`/${locale}/legal-notice`} className="hover:underline">{f.legalNotice}</Link></li>
            <li><Link href={`/${locale}/privacy`} className="hover:underline">{f.privacy}</Link></li>
            <li><Link href={`/${locale}/accessibility`} className="hover:underline">{f.accessibility}</Link></li>
            <li><Link href={`/${locale}/contact`} className="hover:underline">{f.contact}</Link></li>
          </ul>
          <p className="text-white/80">
            © {dict.site.name} — {f.operatedBy}
          </p>
        </div>
      </div>
    </footer>
  );
}
