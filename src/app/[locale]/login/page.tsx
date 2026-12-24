import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InfoIcon, LockIcon, UserIcon } from "@/components/Icons";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/locale";

export async function generateMetadata({ params }: PageProps<"/[locale]/login">): Promise<Metadata> {
  return {
    title: getDictionary(requireLocale((await params).locale)).login.title,
    robots: { index: false },
  };
}

/**
 * Registrar login page.
 * PLACEHOLDER: not functional. The fields have no `name` and the button does not submit,
 * so nothing is ever sent. It will be connected to the CoCCA registrar portal later (Phase 3).
 */
export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const locale = requireLocale((await params).locale);
  const dict = getDictionary(locale);
  const t = dict.login;

  return (
    <div className="bg-surface">
      <div className="mx-auto grid max-w-5xl gap-0 px-4 py-12 sm:py-16 lg:grid-cols-2">
        <div style={{ backgroundColor: "#062653" }} className="hidden flex-col justify-between rounded-l-2xl bg-[#062653] p-10 text-white lg:flex">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">{t.title}</h1>
            <p className="mt-3 text-lg text-white/85">{t.subtitle}</p>
            <div aria-hidden="true" className="mt-5 h-1 w-16 rounded-full bg-secondary-500" />
          </div>
          <Image src="/images/logos/nic-dj-new.png" alt="" width={220} height={206} className="self-center rounded-full bg-white p-3" />
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-blue-200 via-sky-100 to-emerald-100 p-6 shadow-lg ring-1 ring-line sm:p-10 lg:rounded-l-none">
          <h1 className="text-3xl font-extrabold text-primary-900 lg:hidden">{t.title}</h1>
          <h2 className="mt-2 text-xl font-bold text-primary-900 lg:mt-0">{t.formTitle}</h2>

          <p role="note" className="mt-4 flex items-start gap-2 rounded-lg bg-primary-50 p-3 text-sm text-primary-900">
            <InfoIcon className="mt-0.5 shrink-0" />
            {t.demoNotice}
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-user" className="text-sm font-medium">
                {t.email}
              </label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-line bg-white px-3 focus-within:ring-2 focus-within:ring-primary-600">
                <UserIcon width={18} height={18} className="shrink-0 text-muted" />
                <input
                  id="login-user"
                  type="text"
                  autoComplete="username"
                  className="min-w-0 flex-1 bg-transparent py-2.5 focus-visible:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="login-password" className="text-sm font-medium">
                {t.password}
              </label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-line bg-white px-3 focus-within:ring-2 focus-within:ring-primary-600">
                <LockIcon width={18} height={18} className="shrink-0 text-muted" />
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  className="min-w-0 flex-1 bg-transparent py-2.5 focus-visible:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="size-4 accent-primary-700" />
                {t.remember}
              </label>
              <Link href={`/${locale}/contact`} className="font-medium text-primary-700 hover:underline">
                {t.forgot}
              </Link>
            </div>
            <button
              type="button"
              className="w-full rounded-lg bg-primary-700 px-5 py-3 font-semibold text-white hover:bg-primary-900"
            >
              {t.button}
            </button>
          </form>

          <p className="mt-6 text-sm text-muted">
            {t.noAccount}{" "}
            <Link href={`/${locale}/registrars/become-a-registrar`} className="font-semibold text-primary-700 hover:underline">
              {t.becomeLink}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
