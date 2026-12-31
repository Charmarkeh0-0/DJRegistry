import Image from "next/image";
import type { ReactNode } from "react";
import { ImageIcon } from "./Icons";

/**
 * Banner at the top of inner pages: title and subtitle on the left, photo on the right.
 * Without `image`, a decorative placeholder is shown until a photo is chosen.
 */
export function PageBanner({
  title,
  subtitle,
  image,
  imagePosition = "center",
  placeholderLabel,
  extraBottom = false,
  children,
}: {
  title: string;
  subtitle?: string;
  /** Path under public/, e.g. "/images/banners/about.jpeg". */
  image?: string;
  /** CSS object-position, to keep the interesting part of the photo visible. */
  imagePosition?: string;
  /** Text shown on the placeholder, e.g. "Image à venir". */
  placeholderLabel: string;
  /** Extra space at the bottom, for content that overlaps the banner edge (WHOIS search bar). */
  extraBottom?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b-4 border-secondary-500 bg-primary-50">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="-z-20 object-cover"
          style={{ objectPosition: imagePosition }}
        />
      ) : (
        // PLACEHOLDER: replace with a photo (pass `image`) once one is chosen for this page.
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-linear-to-br from-white via-primary-50 to-primary-600/50">
          <div className="absolute -right-24 -top-24 size-96 rounded-full bg-primary-600/15" />
          <div className="absolute -bottom-32 right-40 size-80 rounded-full bg-secondary-500/15" />
          <p className="absolute bottom-4 right-4 hidden items-center gap-2 rounded-full border border-dashed border-primary-700/40 bg-white/60 px-3 py-1 text-xs font-medium text-primary-700 sm:flex">
            <ImageIcon width={16} height={16} />
            {placeholderLabel}
          </p>
        </div>
      )}
      {/* White fade on the left keeps the title readable over any photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-white/80 sm:bg-transparent sm:bg-linear-to-r sm:from-white/95 sm:via-white/80 sm:via-40% sm:to-white/0 sm:to-75%"
      />

      <div className={`mx-auto max-w-6xl px-4 pt-10 sm:pt-14 ${extraBottom ? "pb-20 sm:pb-24" : "pb-10 sm:pb-14"}`}>
        <h1 className="text-3xl font-extrabold tracking-tight text-primary-900 sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl text-base font-medium text-primary-900 sm:text-2xl">{subtitle}</p>}
        <div aria-hidden="true" className="mt-5 h-1 w-16 rounded-full bg-secondary-500" />
        {children}
      </div>
    </section>
  );
}
