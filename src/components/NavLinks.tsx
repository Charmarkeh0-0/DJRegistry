"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "./MobileMenu";

/** True when the current page belongs to this menu item (its path, or one of `match`, is a prefix). */
export function isActive(pathname: string, item: NavItem): boolean {
  const bases = item.match ?? [item.href.split("#")[0]];
  return bases.some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

/** Main menu on large screens; the current section is highlighted. */
export function NavLinks({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-medium hover:bg-primary-50 hover:text-primary-700 ${
                  active ? "bg-primary-50 text-primary-700" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
