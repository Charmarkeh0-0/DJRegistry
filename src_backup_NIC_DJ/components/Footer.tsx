import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { DjiboutiMap } from "./DjiboutiMap";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;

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
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-9 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr_1.5fr_1.1fr] lg:items-center lg:gap-7 lg:px-8">
        <div>
          <p className="text-xl font-bold">{dict.site.name}</p>
          <p className="mt-3 max-w-[220px] text-sm leading-6 text-white/80">
            {dict.site.tagline}
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title} className="min-w-0 border-l border-white/15 pl-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white/75">
              {column.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="text-white/90 transition-colors hover:text-sky-300 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="min-w-0 border-l border-white/15 pl-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/75">
            CONTACT
          </h2>

          <ul className="mt-4 space-y-3 text-sm text-white/90">
            <li>
              <a href="mailto:info@nicdj.dj" className="transition-colors hover:text-sky-300 hover:underline">
                info@nicdj.dj
              </a>
            </li>
            <li>
              <a href="tel:+25321321290" className="transition-colors hover:text-sky-300 hover:underline">
                +253 21321290
              </a>
            </li>
            <li className="leading-6 text-white/80">
              3, Blvd George Pompidou, BP 2105, Djibouti, Republic of Djibouti
            </li>
            <li>
              <a href="https://nicdj.dj" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-sky-300 hover:underline">
                https://nicdj.dj
              </a>
            </li>
          </ul>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="flex w-full items-center justify-center lg:justify-end lg:scale-110"><DjiboutiMap className="w-full max-w-[450px] rounded-2xl" /></div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 text-sm md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="font-bold">{dict.site.name}</p>
            <p className="text-white/80">{f.slogan}</p>
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-white/90 md:divide-x md:divide-white/30 md:gap-x-0 [&>li]:md:px-4">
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