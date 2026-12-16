import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/i18n/format";
import type { NewsMeta } from "@/lib/content";

export function NewsCard({ locale, dict, item }: { locale: Locale; dict: Dictionary; item: NewsMeta }) {
  return (
    <article className="relative flex h-full flex-col rounded-lg border border-line bg-white p-5 hover:border-primary-600">
      <p className="text-sm text-muted">
        <span className="font-semibold text-secondary-700">{dict.news.categories[item.category]}</span>
        {" · "}
        <time dateTime={item.date}>{formatDate(item.date, locale)}</time>
      </p>
      <h3 className="mt-2 text-lg font-semibold text-primary-900">
        {/* The ::after makes the whole card clickable while keeping one link. */}
        <Link href={`/${locale}/news/${item.slug}`} className="after:absolute after:inset-0">
          {item.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm text-muted">{item.description}</p>
    </article>
  );
}
