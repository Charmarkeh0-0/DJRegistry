"use client";

import { useState } from "react";

type Props = {
  id: number;
  endpoint: string;
  statuses: [string, string][];
};

export default function StatusActions({ id, endpoint, statuses }: Props) {
  const [status, setStatus] = useState(statuses[0][0]);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, notes }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Enregistrement impossible.");
      setMessage("Mise à jour enregistrée.");
      window.location.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Erreur.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-5 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-[180px_1fr_auto]">
      <label className="sr-only" htmlFor={`status-${id}`}>Nouveau statut</label>
      <select id={`status-${id}`} value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-lg border border-slate-300 px-3 text-sm">
        {statuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <input value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} placeholder="Note interne (facultatif)" className="h-10 min-w-0 rounded-lg border border-slate-300 px-3 text-sm" />
      <button onClick={save} disabled={busy} className="h-10 rounded-lg bg-blue-900 px-4 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? "Enregistrement…" : "Mettre à jour"}</button>
      {message && <p role="status" className="text-xs text-slate-600 sm:col-span-3">{message}</p>}
    </div>
  );
}
