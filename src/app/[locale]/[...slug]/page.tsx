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
 * Pages under registrars/ have their own route (/registrars is the directory).
 */
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return listPageSlugs(requireLocale(params.locale))
    .filter((slug) => slug[0] !== "registrars")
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
  if (sectionLabel && section.length > 0) {
    breadcrumbs.push({ label: sectionLabel, href: `/${locale}/${section[0].slug.join("/")}` });
  }
  breadcrumbs.push({ label: page.title });

  return <ContentPage locale={locale} dict={dict} page={page} section={section} breadcrumbs={breadcrumbs} />;
}
