import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const columns = [
    {
      title: f.domainTitle,
      links: [
        { href: "/get-a-domain", label: f.howItWorks },
        { href: "/policies/naming-charter", label: f.policies },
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
        { href: "/news", label: dict.nav.news },
      ],
    },
  ];

  return (
    <footer className="mt-16 bg-primary-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-bold">{dict.site.name}</p>
          <p className="mt-2 text-sm text-white/80">{dict.site.tagline}</p>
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
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-sm text-white/80 sm:flex-row sm:justify-between">
          <p>
            © {dict.site.name} — {f.operatedBy}
          </p>
          <ul className="flex flex-wrap gap-4">
            <li><Link href={`/${locale}/legal-notice`} className="hover:underline">{f.legalNotice}</Link></li>
            <li><Link href={`/${locale}/privacy`} className="hover:underline">{f.privacy}</Link></li>
            <li><Link href={`/${locale}/accessibility`} className="hover:underline">{f.accessibility}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
