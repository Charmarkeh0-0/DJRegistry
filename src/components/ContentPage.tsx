import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { format, formatDate } from "@/i18n/format";
import type { Page, PageMeta } from "@/lib/content";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { PageBanner } from "./PageBanner";
import { ContactPage } from "./ContactPage";

export function ContentPage({
  locale,
  dict,
  page,
  section = [],
  breadcrumbs,
}: {
  locale: Locale;
  dict: Dictionary;
  page: Page;
  section?: PageMeta[];
  breadcrumbs: Crumb[];
}) {
  const hasMenu = section.length > 1;
  const currentPath = page.slug.join("/");

  const isWideResourcePage = [
    "resources/documentation",
    "resources/glossary",
    "resources/faq",
  ].includes(currentPath);

  const bannerImage =
    currentPath === "contact"
      ? "/images/banners/contact-network.webp"
      : currentPath === "resources/documentation"
        ? "/images/banners/data-center.jpg"
        : currentPath === "resources/glossary"
          ? "/images/banners/lac-assal.jpg"
          : currentPath === "resources/faq"
            ? "/images/banners/grand-bara.jpg"
            : currentPath === "resources/downloads"
              ? "/images/banners/downloads-banner.png"
              : currentPath === "partners"
                ? "/images/banners/djibouti-telecom.jpg"
                : undefined;
  return (
    <>
      <PageBanner
        title={page.title}
        subtitle={page.description}
        image={bannerImage}
        imagePosition="center"
        placeholderLabel={dict.content.imagePlaceholder}
      />

      <div
        className={`resource-page mx-auto w-full px-4 py-8 sm:px-6 lg:px-8 ${
          isWideResourcePage ? "max-w-[1600px]" : "max-w-6xl"
        }`}
      >
        <Breadcrumbs items={breadcrumbs} label={dict.nav.breadcrumb} />

        <div
          className={
            hasMenu
              ? "mt-8 grid grid-cols-1 gap-7 lg:grid-cols-[260px_minmax(0,1fr)]"
              : "mt-8"
          }
        >
          {hasMenu && (
            <aside className="resource-sidebar">
              <h2 className="resource-sidebar-title">
                {dict.content.inThisSection}
              </h2>

              <ul className="resource-sidebar-list">
                {section.map((item) => {
                  const path = item.slug.join("/");
                  const current = path === currentPath;

                  return (
                    <li key={path}>
                      <Link
                        href={`/${locale}/${path}`}
                        aria-current={current ? "page" : undefined}
                        className={`resource-sidebar-link ${
                          current ? "is-active" : ""
                        }`}
                      >
                        <span>{item.title}</span>
                        <span aria-hidden="true" className="resource-sidebar-arrow">
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </aside>
          )}

          {currentPath === "contact" ? (
            <ContactPage locale={locale} />
          ) : (
            <MarkdownBody locale={locale} dict={dict} page={page} />
          )}
        </div>
      </div>
    </>
  );
}

export function MarkdownBody({
  locale,
  dict,
  page,
}: {
  locale: Locale;
  dict: Dictionary;
  page: Page;
}) {
  return (
    <article className="resource-article min-w-0">

      <div
        className="prose resource-prose mt-6"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />

      <p className="resource-updated">
        {format(dict.content.updated, {
          date: formatDate(page.updated, locale),
        })}
      </p>
    </article>
  );
}