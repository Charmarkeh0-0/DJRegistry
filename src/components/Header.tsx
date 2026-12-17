import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SearchIcon } from "./Icons";
import { MobileMenu, type NavItem } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items: NavItem[] = [
    { href: `/${locale}/get-a-domain`, label: dict.nav.getDomain },
    { href: `/${locale}/registrars`, label: dict.nav.registrars },
    { href: `/${locale}/resources`, label: dict.nav.resources, match: [`/${locale}/resources`, `/${locale}/policies`] },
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

        <NavLinks label={dict.nav.menu} items={items} />

        <div className="flex items-center gap-2">
          <Link
            href={whoisHref}
            className="hidden items-center gap-2 rounded-lg bg-primary-900 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 sm:inline-flex"
          >
            <SearchIcon width={16} height={16} />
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
