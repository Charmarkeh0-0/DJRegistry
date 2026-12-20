"use client";

import { FormEvent, useState } from "react";

export default function AbuseReportForm({ locale }: { locale: "fr" | "en" }) {
  const fr = locale === "fr";
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = {
      domainName: String(form.get("domainName") || ""),
      abuseType: String(form.get("abuseType") || "other"),
      description: String(form.get("description") || ""),
      evidenceUrl: String(form.get("evidenceUrl") || ""),
      reporterEmail: String(form.get("reporterEmail") || ""),
    };
    try {
      const response = await fetch("/api/public/abuse-reports", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Erreur");
      setMessage((fr ? "Signalement reçu. Référence : " : "Report received. Reference: ") + data.reference);
      formElement.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : (fr ? "Envoi impossible." : "Submission failed."));
    } finally {
      setBusy(false);
    }
  }
  const label = "mb-1.5 block text-sm font-semibold text-slate-800";
  const input = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-100";
  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div><label className={label} htmlFor="domainName">{fr ? "Nom de domaine concerné *" : "Affected domain name *"}</label><input className={input} id="domainName" name="domainName" placeholder="exemple.dj" required/></div>
      <div><label className={label} htmlFor="abuseType">{fr ? "Type d'abus *" : "Abuse type *"}</label><select className={input} id="abuseType" name="abuseType"><option value="phishing">Phishing / hameçonnage</option><option value="malware">Malware</option><option value="spam">Spam</option><option value="fraud">{fr ? "Fraude" : "Fraud"}</option><option value="illegal_content">{fr ? "Contenu illégal" : "Illegal content"}</option><option value="other">{fr ? "Autre" : "Other"}</option></select></div>
      <div><label className={label} htmlFor="description">{fr ? "Description et éléments factuels *" : "Description and factual details *"}</label><textarea className="min-h-36 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-100" id="description" name="description" minLength={30} maxLength={5000} required/></div>
      <div><label className={label} htmlFor="evidenceUrl">{fr ? "Lien vers les preuves (facultatif)" : "Evidence URL (optional)"}</label><input className={input} id="evidenceUrl" name="evidenceUrl" type="url" placeholder="https://"/></div>
      <div><label className={label} htmlFor="reporterEmail">{fr ? "Votre e-mail (facultatif)" : "Your email (optional)"}</label><input className={input} id="reporterEmail" name="reporterEmail" type="email"/></div>
      <button disabled={busy} className="rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? (fr ? "Envoi…" : "Submitting…") : (fr ? "Transmettre le signalement" : "Submit report")}</button>
      {message && <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-950">{message}</p>}
    </form>
  );
}
