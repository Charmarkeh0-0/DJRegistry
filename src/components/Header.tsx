import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SearchIcon, UserIcon } from "./Icons";
import { MobileMenu, type NavItem } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const l = `/${locale}`;
  const n = dict.nav.sub;
  const items: NavItem[] = [
    {
      href: `${l}/get-a-domain`,
      label: dict.nav.getDomain,
      match: [`${l}/get-a-domain`, `${l}/domains`, `${l}/search`],
      children: [
        { href: `${l}/get-a-domain`, label: n.getDomain },
        { href: `${l}/domains/extensions`, label: n.extensions },
        { href: `${l}/domains/renewal-transfer`, label: n.renewal },
        { href: `${l}/search`, label: n.search },
        { href: `${l}/whois`, label: n.whois },
      ],
    },
    {
      href: `${l}/registrars`,
      label: dict.nav.registrars,
      match: [`${l}/registrars`, `${l}/login`],
      children: [
        { href: `${l}/registrars`, label: n.registrarsList },
        { href: `${l}/registrars/become-a-registrar`, label: n.becomeRegistrar },
        { href: `${l}/login`, label: n.registrarArea },
      ],
    },
    {
      href: `${l}/resources`,
      label: dict.nav.resources,
      match: [`${l}/resources`, `${l}/policies`],
      children: [
        { href: `${l}/resources/dns-dnssec`, label: n.dnssec },
        { href: `${l}/resources/downloads`, label: n.downloads },
        { href: `${l}/resources/documentation`, label: n.documentation },
        { href: `${l}/resources/faq`, label: n.faq },
        { href: `${l}/resources/glossary`, label: n.glossary },
        { href: `${l}/resources#documents`, label: n.policies },
      ],
    },
    { href: `${l}/news`, label: dict.nav.news },
    {
      href: `${l}/about`,
      label: dict.nav.about,
      match: [`${l}/about`, `${l}/governance`, `${l}/partners`, `${l}/contact`],
      children: [
        { href: `${l}/about`, label: n.aboutUs },
        { href: `${l}/governance`, label: n.governance },
        { href: `${l}/partners`, label: n.partners },
        { href: `${l}/contact`, label: n.contact },
      ],
    },
  ];
  const whoisHref = `/${locale}/whois`;
  const loginHref = `/${locale}/login`;

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href={`/${locale}`} className="shrink-0 rounded-md">
          <Image
            src="/images/logos/djibouti-telecom.png"
            alt={`Djibouti Telecom — ${dict.site.name} — ${dict.nav.home}`}
            width={60}
            height={60}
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
          <Link
            href={loginHref}
            className="hidden items-center gap-2 rounded-lg border-2 border-primary-900 px-4 py-1.5 text-sm font-semibold text-primary-900 hover:bg-primary-50 sm:inline-flex"
          >
            <UserIcon width={16} height={16} />
            {dict.nav.login}
          </Link>
          <LanguageSwitcher
            locale={locale}
            groupLabel={dict.nav.language}
            switchLabel={dict.nav.switchLanguageLabel}
          />
          <MobileMenu label={dict.nav.menu} items={[
              ...items,
              { href: whoisHref, label: dict.nav.whois },
              { href: loginHref, label: dict.nav.login },
            ]} />
        </div>
      </div>
    </header>
  );
}
