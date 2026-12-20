import { adminDb } from "@/lib/admin/db";

export const dynamic = "force-dynamic";

async function count(table: "registrar_applications" | "abuse_reports", status?: string) {
  const query = status
    ? `SELECT COUNT(*)::int AS count FROM ${table} WHERE status = $1`
    : `SELECT COUNT(*)::int AS count FROM ${table}`;
  const result = await adminDb.query(query, status ? [status] : []);
  return result.rows[0].count as number;
}

export default async function AdminDashboard() {
  const [applications, pendingApplications, reports, openReports] = await Promise.all([
    count("registrar_applications"),
    count("registrar_applications", "new"),
    count("abuse_reports"),
    count("abuse_reports", "new"),
  ]);
  const cards = [
    ["Demandes de registrars", applications, `${pendingApplications} nouvelles`, "blue"],
    ["Signalements d'abus", reports, `${openReports} nouveaux`, "green"],
  ] as const;
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Tableau de bord</p>
      <h1 className="mt-2 text-3xl font-bold text-blue-950">Vue d'ensemble</h1>
      <p className="mt-2 text-slate-600">Suivi des demandes et des signalements reçus par le registre .dj.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {cards.map(([title, value, detail, color]) => (
          <section key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-600">{title}</p>
            <p className={`mt-3 text-4xl font-bold ${color === "green" ? "text-green-700" : "text-blue-900"}`}>{value}</p>
            <p className="mt-2 text-sm text-slate-500">{detail}</p>
          </section>
        ))}
      </div>
      <section className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-bold text-amber-950">Rappel opérationnel</h2>
        <p className="mt-1 text-sm leading-6 text-amber-900">Les décisions d'accréditation, suspensions et actions liées aux abus doivent être prises par un agent habilité et documentées. Ce tableau de bord ne déclenche aucune opération EPP ni modification DNS.</p>
      </section>
    </div>
  );
}
