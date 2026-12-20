
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { format, formatDate } from "@/i18n/format";
import type { Page, PageMeta } from "@/lib/content";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { PageBanner } from "./PageBanner";
import { PlaceholderNotice } from "./PlaceholderNotice";

/** Layout for Markdown pages: banner, breadcrumbs, optional section menu, body, last update. */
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

  // Images dedicated to Documentation, Glossary and FAQ.
  // All other pages keep their existing banner behavior.
  const bannerImage =
    currentPath === "resources/documentation"
      ? "/images/banners/resources.jpeg"
      : currentPath === "resources/glossary"
        ? "/images/banners/whois.jpeg"
        : currentPath === "resources/faq"
          ? "/images/banners/get-a-domain.jpeg"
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

      <div className="mx-auto max-w-6xl px-4 py-8">
        <Breadcrumbs items={breadcrumbs} label={dict.nav.breadcrumb} />

        <div
          className={
            hasMenu
              ? "mt-6 grid gap-8 lg:grid-cols-[14rem_1fr]"
              : "mt-6"
          }
        >
          {hasMenu && (
            <nav aria-labelledby="section-menu-title">
              <h2
                id="section-menu-title"
                className="text-sm font-semibold uppercase tracking-wide text-muted"
              >
                {dict.content.inThisSection}
              </h2>

              <ul className="mt-3 space-y-1 border-l border-line">
                {section.map((item) => {
                  const path = item.slug.join("/");
                  const current = path === currentPath;

                  return (
                    <li key={path}>
                      <Link
                        href={`/${locale}/${path}`}
                        aria-current={current ? "page" : undefined}
                        className={`-ml-px block border-l-2 px-3 py-1 text-sm ${
                          current
                            ? "border-primary-700 font-semibold text-primary-700"
                            : "border-transparent text-ink hover:text-primary-700"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          <MarkdownBody locale={locale} dict={dict} page={page} />
        </div>
      </div>
    </>
  );
}

/** Body of a Markdown page: placeholder notice, text, last update. */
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
    <article className="max-w-3xl">
      {page.placeholder && (
        <PlaceholderNotice text={dict.content.placeholderNotice} />
      )}

      <div
        className="prose mt-6"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />

      <p className="mt-10 text-sm text-muted">
        {format(dict.content.updated, {
          date: formatDate(page.updated, locale),
        })}
      </p>
    </article>
  );
}
