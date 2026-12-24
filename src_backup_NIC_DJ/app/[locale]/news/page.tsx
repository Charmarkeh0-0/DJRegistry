import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { PageBanner } from "@/components/PageBanner";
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
    <>
      <PageBanner
        title={dict.news.title}
        subtitle={dict.news.intro}
        image="/images/banners/news.jpeg"
        imagePosition="center 40%"
        placeholderLabel={dict.content.imagePlaceholder}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        {news.length === 0 ? (
          <p>{dict.news.empty}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <NewsCard key={item.slug} locale={locale} dict={dict} item={item} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
