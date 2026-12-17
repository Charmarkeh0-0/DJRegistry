"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Locale, locales } from "@/i18n/config";
import { GlobeIcon } from "./Icons";

/**
 * FR | EN toggle. The current language is highlighted; the other one links to the
 * same page in that language (/fr/registrars ↔ /en/registrars).
 */
export function LanguageSwitcher({
  locale,
  groupLabel,
  switchLabel,
}: {
  locale: Locale;
  /** Accessible name of the toggle, e.g. "Langue". */
  groupLabel: string;
  /** Accessible name of the link to the other language, e.g. "Read this page in English". */
  switchLabel: string;
}) {
  const pathname = usePathname();

  return (
    <div role="group" aria-label={groupLabel} className="flex items-center gap-1.5">
      <GlobeIcon className="hidden text-primary-700 sm:block" />
      <div className="flex rounded-full bg-primary-50 p-0.5 ring-1 ring-line">
        {locales.map((target) => {
          const label = target.toUpperCase();
          const base = "rounded-full px-3 py-1 text-sm font-semibold";

          if (target === locale) {
            return (
              <span key={target} aria-current="true" className={`${base} bg-primary-700 text-white`}>
                {label}
              </span>
            );
          }
          return (
            <Link
              key={target}
              href={pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`)}
              hrefLang={target}
              lang={target}
              aria-label={switchLabel}
              className={`${base} text-primary-700 hover:bg-white`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
