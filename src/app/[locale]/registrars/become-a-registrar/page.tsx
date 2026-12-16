import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";
import { getPage } from "@/lib/content";

const SLUG = ["registrars", "become-a-registrar"];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/registrars/become-a-registrar">): Promise<Metadata> {
  const page = getPage(requireLocale((await params).locale), SLUG);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function BecomeRegistrarPage({ params }: PageProps<"/[locale]/registrars/become-a-registrar">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const page = getPage(locale, SLUG);
  if (!page) notFound();

  return (
    <ContentPage
      locale={locale}
      dict={dict}
      page={page}
      breadcrumbs={[
        { label: dict.nav.home, href: `/${locale}` },
        { label: dict.nav.registrars, href: `/${locale}/registrars` },
        { label: page.title },
      ]}
    />
  );
}
