import { adminDb } from "@/lib/admin/db";
import { requireAdminRole } from "@/lib/admin/session";
import StatusActions from "../StatusActions";

export const dynamic = "force-dynamic";

export default async function RegistrarApplicationsPage() {
  await requireAdminRole(["super_admin", "registry_manager"]);
  const result = await adminDb.query(
    `SELECT id, company_name, country_code, contact_name, email, phone, website,
            icann_accredited, technical_capability, status, created_at
     FROM registrar_applications ORDER BY created_at DESC LIMIT 200`,
  );
  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-950">Demandes d'accréditation</h1>
      <p className="mt-2 text-slate-600">Examinez les dossiers reçus. L'approbation dans ce tableau ne crée pas automatiquement un accès EPP.</p>
      <div className="mt-6 space-y-4">
        {result.rows.length === 0 && <p className="rounded-2xl bg-white p-6 text-slate-600">Aucune demande reçue.</p>}
        {result.rows.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-blue-950">{item.company_name}</h2>
                <p className="text-sm text-slate-600">{item.contact_name} · {item.country_code} · {item.email}</p>
                <p className="text-sm text-slate-600">{item.phone}{item.website ? ` · ${item.website}` : ""}</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">{item.status}</span>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.technical_capability}</p>
            <p className="mt-3 text-xs text-slate-500">Accréditation ICANN déclarée : {item.icann_accredited ? "Oui" : "Non"} · Reçue le {new Date(item.created_at).toLocaleString("fr-FR")}</p>
            <StatusActions id={Number(item.id)} endpoint="/api/admin/registrar-applications" statuses={[["new","Nouvelle"],["under_review","En examen"],["approved","Approuvée"],["rejected","Rejetée"]]} />
          </article>
        ))}
      </div>
    </div>
  );
}
