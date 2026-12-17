"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "./Icons";
import { isActive } from "./NavLinks";

export interface NavItem {
  href: string;
  label: string;
  /** Path prefixes that mark this item as current, when they differ from `href`. */
  match?: string[];
}

/** Menu for small screens. Re-mounted on each navigation so it closes after a link is clicked. */
export function MobileMenu({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <details key={pathname} className="relative lg:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-semibold text-primary-700 [&::-webkit-details-marker]:hidden">
        <MenuIcon />
        {label}
      </summary>
      <nav
        aria-label={label}
        className="absolute right-0 z-20 mt-2 w-64 rounded-lg border border-line bg-white p-2 shadow-lg"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 text-ink hover:bg-primary-50"
                aria-current={isActive(pathname, item) ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
