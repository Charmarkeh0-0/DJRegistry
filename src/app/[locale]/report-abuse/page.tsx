import type { Metadata } from "next";
import { requireLocale } from "@/i18n/locale";
import AbuseReportForm from "@/components/public/AbuseReportForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/report-abuse">): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  return { title: locale === "fr" ? "Signaler un abus" : "Report abuse" };
}

export default async function ReportAbusePage({ params }: PageProps<"/[locale]/report-abuse">) {
  const locale = requireLocale((await params).locale);
  const fr = locale === "fr";
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-4 py-14 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-green-300">NIC DJIBOUTI · TRUST & SAFETY</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{fr ? "Signaler un abus lié à un domaine .dj" : "Report abuse involving a .dj domain"}</h1>
          <p className="mt-3 max-w-2xl text-blue-100">{fr ? "Transmettez les informations nécessaires à l'examen d'un incident présumé." : "Provide the information needed to review a suspected incident."}</p>
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <p className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">{fr ? "Ce formulaire est destiné aux signalements liés aux noms de domaine .dj. En cas de danger immédiat, contactez directement les autorités compétentes. N'envoyez pas de données personnelles sensibles non nécessaires." : "This form is for reports involving .dj domain names. For immediate danger, contact the relevant authorities. Do not submit unnecessary sensitive personal data."}</p>
        <AbuseReportForm locale={locale}/>
      </div>
    </div>
  );
}
