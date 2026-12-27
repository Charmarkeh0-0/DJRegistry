import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import type { Crumb } from "@/components/Breadcrumbs";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getPage, listPageSlugs, listSection } from "@/lib/content";

/**
 * Every Markdown file in content/{locale}/pages/ becomes a page:
 *   content/fr/pages/policies/naming-charter.md → /fr/policies/naming-charter
 * Some pages have their own route with a custom layout, and are skipped here.
 */
const OWN_ROUTE = new Set(["registrars", "about", "get-a-domain", "contact"]);

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return listPageSlugs(requireLocale(params.locale))
    .filter((slug) => !OWN_ROUTE.has(slug[0]))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[...slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getPage(requireLocale(locale), slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function MarkdownPage({ params }: PageProps<"/[locale]/[...slug]">) {
  const { locale: localeParam, slug } = await params;
  const locale = requireLocale(localeParam);
  const dict = getDictionary(locale);
  const page = getPage(locale, slug);
  if (!page) notFound();

  const sectionKey = slug.length === 2 ? slug[0] : null;
  const section = sectionKey ? listSection(locale, sectionKey) : [];
  const sectionLabel =
    sectionKey && sectionKey in dict.content.sections
      ? dict.content.sections[sectionKey as keyof typeof dict.content.sections]
      : null;

  const breadcrumbs: Crumb[] = [{ label: dict.nav.home, href: `/${locale}` }];
  if (sectionLabel) {
    // Policies and resources are listed on the /resources hub; domain pages belong to "Get a .dj".
    const hub = sectionKey === "domains" ? "get-a-domain" : "resources";
    breadcrumbs.push({ label: sectionLabel, href: `/${locale}/${hub}` });
  }
  breadcrumbs.push({ label: page.title });

  return <ContentPage locale={locale} dict={dict} page={page} section={section} breadcrumbs={breadcrumbs} />;
}
