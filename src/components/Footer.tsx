import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { DjiboutiMap } from "./DjiboutiMap";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;

  const columns = [
    {
      title: `🌍 ${f.domainTitle}`,
      links: [
        { href: "/get-a-domain", label: `🔎 ${f.howItWorks}` },
        { href: "/resources", label: `📜 ${f.policies}` },
        { href: "/whois", label: `🌐 ${dict.nav.whois}` },
      ],
    },
    {
      title: `🏢 ${f.registrarsTitle}`,
      links: [
        { href: "/registrars", label: `📋 ${f.directory}` },
        { href: "/registrars/become-a-registrar", label: `🤝 ${f.becomeRegistrar}` },
        { href: "/resources/documentation", label: `📚 ${f.documentation}` },
      ],
    },
    {
      title: `🆘 ${f.helpTitle}`,
      links: [
        { href: "/resources/faq", label: `❓ ${f.faq}` },
        { href: "/contact", label: `✉️ ${f.contact}` },
        { href: "/policies/abuse", label: `🛡️ ${f.reportAbuse}` },
        { href: "/news", label: `📰 ${dict.nav.news}` },
      ],
    },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/20 bg-[#062653] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_10%,rgba(25,130,220,0.09),transparent_40%),radial-gradient(ellipse_at_90%_90%,rgba(20,160,90,0.07),transparent_35%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1.3fr] lg:gap-8 lg:px-8">

        <div className="flex flex-col items-start">
          <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/20 bg-white p-2 shadow-sm">
            <DjiboutiMap className="w-full" />
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white">
            NIC <span className="text-[#159447]">.DJ</span>
          </h2>

          <p className="mt-3 max-w-xs text-sm leading-7 text-slate-200">
            {dict.site.tagline}
          </p>

          <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" />
        </div>

        {columns.map((column) => (
          <div key={column.title} className="min-w-0 border-t border-white/20 pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <h2 className="border-b border-white/20 pb-4 text-sm font-extrabold uppercase tracking-wide text-white">
              {column.title}
            </h2>

            <ul className="mt-6 space-y-5 text-sm text-slate-200">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="inline-flex transition-all duration-200 hover:translate-x-1 hover:text-[#159447]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="rounded-2xl border border-sky-300/30 bg-[#104783] p-6 text-white shadow-xl shadow-blue-950/30">
          <h2 className="border-b border-white/20 pb-4 text-sm font-bold uppercase tracking-wider">
            📩 Contact NIC .DJ
          </h2>

          <ul className="mt-6 space-y-5 text-sm leading-6 text-slate-200">
            <li>
              <a href="mailto:info@nicdj.dj" className="hover:text-emerald-300">
                ✉️ info@nicdj.dj
              </a>
            </li>
            <li>
              <a href="tel:+25321321290" className="hover:text-emerald-300">
                📞 +253 21 32 12 90
              </a>
            </li>
            <li>
              📍 3, Boulevard George Pompidou, BP 2105, Djibouti, Republic of Djibouti
            </li>
            <li>
              <a href="https://nicdj.dj" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">
                🔗 nicdj.dj
              </a>
            </li>
          </ul>

          <Link
            href={`/${locale}/contact`}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#062653] shadow-md transition-all hover:bg-emerald-100 hover:shadow-lg"
          >
            {f.contact} <span>→</span>
          </Link>
        </div>
      </div>

      <div className="relative bg-[#062653] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 text-sm sm:px-8 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="font-bold">NIC .DJ</p>
            <p className="mt-1 text-slate-300">{f.slogan}</p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-slate-200">
            <li>
              <Link href={`/${locale}/legal-notice`} className="hover:text-emerald-300">
                ⚖️ {f.legalNotice}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/privacy`} className="hover:text-emerald-300">
                🔒 {f.privacy}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/accessibility`} className="hover:text-emerald-300">
                ♿ {f.accessibility}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="hover:text-emerald-300">
                ✉️ {f.contact}
              </Link>
            </li>
          </ul>

          <p className="text-slate-300">
            © {dict.site.name} — {f.operatedBy}
          </p>
        </div>
      </div>
    </footer>
  );
}