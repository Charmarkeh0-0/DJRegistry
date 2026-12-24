"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDownIcon } from "./Icons";
import type { NavItem } from "./MobileMenu";

/** True when the current page belongs to this menu item (its path, or one of `match`, is a prefix). */
export function isActive(pathname: string, item: NavItem): boolean {
  const bases = item.match ?? [item.href.split("#")[0]];
  return bases.some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

/**
 * Main menu on large screens; the current section is highlighted.
 * Items with `children` open a dropdown on hover and when the keyboard focus enters them.
 */
export function NavLinks({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item);
          return (
            <li key={item.href} className="group relative">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium hover:bg-primary-50 hover:text-primary-700 ${
                  active ? "bg-primary-50 text-primary-700" : "text-ink"
                }`}
              >
                {item.label}
                {item.children && (
                  <ChevronDownIcon
                    width={14}
                    height={14}
                    className="transition-transform group-focus-within:rotate-180 group-hover:rotate-180"
                  />
                )}
              </Link>
              {item.children && (
                // pt-2 bridges the gap so the menu stays open while the pointer moves down.
                <div className="invisible absolute left-0 top-full z-30 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-64 rounded-xl border border-line bg-white p-2 shadow-xl shadow-primary-900/10">
                    {item.children.map((child) => {
                      // Anchor links (e.g. #documents) point inside a page, so they are never the current page.
                      const current = pathname === child.href;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={current ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2 text-sm hover:bg-primary-50 hover:text-primary-700 ${
                              current ? "font-semibold text-primary-700" : "text-ink"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
