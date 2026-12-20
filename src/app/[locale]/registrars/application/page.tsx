import type { Metadata } from "next";
import { requireLocale } from "@/i18n/locale";
import RegistrarApplicationForm from "@/components/public/RegistrarApplicationForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/registrars/application">): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  return { title: locale === "fr" ? "Demande d'accréditation registrar" : "Registrar accreditation application" };
}

export default async function RegistrarApplicationPage({ params }: PageProps<"/[locale]/registrars/application">) {
  const locale = requireLocale((await params).locale);
  const fr = locale === "fr";
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-4 py-14 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-green-300">NIC DJIBOUTI · .DJ</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{fr ? "Demande d'accréditation" : "Accreditation application"}</h1>
          <p className="mt-3 max-w-2xl text-blue-100">{fr ? "Présentez votre entreprise et vos capacités pour devenir bureau d'enregistrement .dj." : "Tell us about your company and technical capabilities to become a .dj registrar."}</p>
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          {fr ? "L'envoi d'une demande ne vaut pas accréditation. Le registre examinera les éléments juridiques, techniques et financiers et pourra demander des pièces justificatives." : "Submitting an application does not grant accreditation. The Registry will review legal, technical and financial requirements and may request supporting documents."}
        </div>
        <RegistrarApplicationForm locale={locale} />
      </div>
    </div>
  );
}
