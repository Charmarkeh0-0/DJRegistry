import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { listNews } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/news">): Promise<Metadata> {
  return { title: getDictionary(requireLocale((await params).locale)).news.title };
}

export default async function NewsPage({ params }: PageProps<"/[locale]/news">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const news = listNews(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary-900">{dict.news.title}</h1>
      <p className="mt-2 text-muted">{dict.news.intro}</p>
      {news.length === 0 ? (
        <p className="mt-8">{dict.news.empty}</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <NewsCard key={item.slug} locale={locale} dict={dict} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
