import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/i18n/format";
import type { NewsMeta } from "@/lib/content";
import { ArrowRightIcon, CalendarIcon, ImageIcon } from "./Icons";

export function NewsCard({
  locale,
  dict,
  item,
  uppercaseDj = false,
}: {
  locale: Locale;
  dict: Dictionary;
  item: NewsMeta;
  uppercaseDj?: boolean;
}) {
  const up = (text: string) => (uppercaseDj ? text.replace(/\.dj\b/g, ".DJ") : text);
  return (
    <article className="relative flex h-full gap-4 rounded-2xl border border-line bg-white p-3 shadow-sm hover:border-primary-600">
      {/* PLACEHOLDER: article photo, to be added as an `image` field in the news frontmatter. */}
      <div
        aria-hidden="true"
        className="flex w-20 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary-50 to-primary-600/30 text-primary-700 sm:w-28"
      >
        <ImageIcon width={28} height={28} />
      </div>
      <div className="flex min-w-0 flex-col py-1">
        <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1 font-semibold text-secondary-700">
            <CalendarIcon width={14} height={14} />
            <time dateTime={item.date}>{formatDate(item.date, locale)}</time>
          </span>
          <span>{dict.news.categories[item.category]}</span>
        </p>
        <h3 className="mt-1 font-bold leading-snug text-primary-900">
          {/* The ::after makes the whole card clickable while keeping one link. */}
          <Link href={`/${locale}/news/${item.slug}`} className="after:absolute after:inset-0">
            {up(item.title)}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{up(item.description)}</p>
        <p aria-hidden="true" className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary-700">
          {dict.news.readMore}
          <ArrowRightIcon width={16} height={16} />
        </p>
      </div>
    </article>
  );
}
