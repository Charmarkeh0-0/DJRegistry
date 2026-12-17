import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu, type NavItem } from "./MobileMenu";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items: NavItem[] = [
    { href: `/${locale}/get-a-domain`, label: dict.nav.getDomain },
    { href: `/${locale}/registrars`, label: dict.nav.registrars },
    { href: `/${locale}/policies/naming-charter`, label: dict.nav.policies },
    { href: `/${locale}/resources/faq`, label: dict.nav.resources },
    { href: `/${locale}/news`, label: dict.nav.news },
    { href: `/${locale}/about`, label: dict.nav.about },
  ];
  const whoisHref = `/${locale}/whois`;

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href={`/${locale}`} className="shrink-0 rounded-md">
          {/* PLACEHOLDER: replace with the compact SVG logo once available (docs/design/brand.md). */}
          <Image
            src="/brand/logo-nic-djibouti.jpeg"
            alt={`${dict.site.name} — ${dict.nav.home}`}
            width={140}
            height={70}
          />
        </Link>

        <nav aria-label={dict.nav.menu} className="hidden lg:block">
          <ul className="flex gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-primary-50 hover:text-primary-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={whoisHref}
            className="hidden rounded-lg bg-primary-700 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-900 sm:inline-block"
          >
            {dict.nav.whois}
          </Link>
          <LanguageSwitcher
            locale={locale}
            groupLabel={dict.nav.language}
            switchLabel={dict.nav.switchLanguageLabel}
          />
          <MobileMenu label={dict.nav.menu} items={[...items, { href: whoisHref, label: dict.nav.whois }]} />
        </div>
      </div>
    </header>
  );
}
