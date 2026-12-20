import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlaceholderNotice } from "@/components/PlaceholderNotice";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/i18n/format";
import { requireLocale } from "@/i18n/locale";
import { getNews, listNews } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return listNews(requireLocale(params.locale)).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getNews(requireLocale(locale), slug);
  return article ? { title: article.title, description: article.description } : {};
}

export default async function NewsArticlePage({ params }: PageProps<"/[locale]/news/[slug]">) {
  const { locale: localeParam, slug } = await params;
  const locale = requireLocale(localeParam);
  const dict = getDictionary(locale);
  const article = getNews(locale, slug);
  if (!article) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs
        label={dict.nav.breadcrumb}
        items={[
          { label: dict.nav.home, href: `/${locale}` },
          { label: dict.news.title, href: `/${locale}/news` },
          { label: article.title },
        ]}
      />
      <article className="mt-6">
        <p className="text-sm text-muted">
          <span className="font-semibold text-secondary-700">{dict.news.categories[article.category]}</span>
          {" · "}
          <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
        </p>
        <h1 className="mt-2 text-3xl font-bold text-primary-900 sm:text-4xl">{article.title}</h1>
        {article.placeholder && <PlaceholderNotice text={dict.content.placeholderNotice} />}
        <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>
      <Link href={`/${locale}/news`} className="mt-10 inline-block font-semibold text-primary-700 underline">
        ← {dict.news.back}
      </Link>
    </div>
  );
}
