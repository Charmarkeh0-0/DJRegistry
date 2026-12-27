import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { format, formatDate } from "@/i18n/format";
import type { Page, PageMeta } from "@/lib/content";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { PageBanner } from "./PageBanner";

/** Banner photo of a Markdown page, by menu section (see the header). */
function bannerFor(slug: string[]): string | undefined {
  const [section, sub] = slug;
  if (section === "resources" && sub === "downloads") return "/images/banners/downloads.jpg";
  if (section === "resources" || section === "policies") return "/images/banners/ressources_policies.jpg";
  if (section === "domains") return "/images/banners/get-a-dj.jpeg";
  if (section === "registrars") return "/images/banners/registrars.jpeg";
  if (["governance", "partners", "contact"].includes(section)) return "/images/banners/about.jpeg";
  return undefined;
}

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

  const bannerImage = bannerFor(page.slug);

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
        className="resource-page mx-auto w-full max-w-6xl px-4 py-8"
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
            <nav aria-labelledby="section-menu-title" className="resource-sidebar">
              <h2 id="section-menu-title" className="resource-sidebar-title">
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
            </nav>
          )}

          <MarkdownBody locale={locale} dict={dict} page={page} />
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
