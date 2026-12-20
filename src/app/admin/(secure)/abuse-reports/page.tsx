import { adminDb } from "@/lib/admin/db";
import { requireAdminRole } from "@/lib/admin/session";
import StatusActions from "../StatusActions";

export const dynamic = "force-dynamic";

export default async function AbuseReportsPage() {
  await requireAdminRole(["super_admin", "registry_manager", "abuse_officer"]);
  const result = await adminDb.query(
    `SELECT id, domain_name, abuse_type, description, evidence_url, reporter_email, status, created_at
     FROM abuse_reports ORDER BY created_at DESC LIMIT 200`,
  );
  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-950">Signalements d'abus</h1>
      <p className="mt-2 text-slate-600">Les informations de signalement sont confidentielles. Limitez leur accès aux agents autorisés.</p>
      <div className="mt-6 space-y-4">
        {result.rows.length === 0 && <p className="rounded-2xl bg-white p-6 text-slate-600">Aucun signalement reçu.</p>}
        {result.rows.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-blue-950">{item.domain_name}</h2>
                <p className="text-sm text-slate-600">{item.abuse_type} · {item.reporter_email || "Contact non communiqué"}</p>
              </div>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">{item.status}</span>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.description}</p>
            {item.evidence_url && <p className="mt-2 break-all text-sm"><a className="text-blue-700 underline" href={item.evidence_url} target="_blank" rel="noreferrer">Consulter le lien de preuve</a></p>}
            <p className="mt-3 text-xs text-slate-500">Reçu le {new Date(item.created_at).toLocaleString("fr-FR")}</p>
            <StatusActions id={Number(item.id)} endpoint="/api/admin/abuse-reports" statuses={[["new","Nouveau"],["under_review","En examen"],["resolved","Résolu"],["closed","Fermé"]]} />
          </article>
        ))}
      </div>
    </div>
  );
}
