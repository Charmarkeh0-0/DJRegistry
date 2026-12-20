"use client";

import { FormEvent, useState } from "react";

export default function RegistrarApplicationForm({ locale }: { locale: "fr" | "en" }) {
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
      companyName: String(form.get("companyName") || ""),
      countryCode: String(form.get("countryCode") || "").toUpperCase(),
      contactName: String(form.get("contactName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      website: String(form.get("website") || ""),
      icannAccredited: form.get("icannAccredited") === "on",
      technicalCapability: String(form.get("technicalCapability") || ""),
      legalEntityConfirmed: form.get("legalEntityConfirmed") === "on",
      policyAcceptance: form.get("policyAcceptance") === "on",
    };
    try {
      const response = await fetch("/api/public/registrar-applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Erreur");
      setMessage((fr ? "Demande reçue. Référence : " : "Application received. Reference: ") + data.reference);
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
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="companyName">{fr ? "Nom de l'entreprise *" : "Company name *"}</label><input className={input} id="companyName" name="companyName" required minLength={2} maxLength={180}/></div>
        <div><label className={label} htmlFor="countryCode">{fr ? "Code pays ISO (ex. DJ) *" : "ISO country code (e.g. DJ) *"}</label><input className={input} id="countryCode" name="countryCode" required minLength={2} maxLength={2}/></div>
        <div><label className={label} htmlFor="contactName">{fr ? "Personne de contact *" : "Contact person *"}</label><input className={input} id="contactName" name="contactName" required/></div>
        <div><label className={label} htmlFor="email">E-mail *</label><input className={input} id="email" name="email" type="email" required/></div>
        <div><label className={label} htmlFor="phone">{fr ? "Téléphone *" : "Phone *"}</label><input className={input} id="phone" name="phone" required/></div>
        <div><label className={label} htmlFor="website">{fr ? "Site web" : "Website"}</label><input className={input} id="website" name="website" type="url" placeholder="https://"/></div>
      </div>
      <label className="flex items-center gap-3 text-sm text-slate-700"><input type="checkbox" name="icannAccredited" className="size-4"/> {fr ? "Notre entreprise est accréditée ICANN" : "Our company is ICANN-accredited"}</label>
      <div><label className={label} htmlFor="technicalCapability">{fr ? "Capacités techniques, support et sécurité *" : "Technical, support and security capabilities *"}</label><textarea className="min-h-32 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-100" id="technicalCapability" name="technicalCapability" required minLength={30} maxLength={4000}/></div>
      <label className="flex items-start gap-3 text-sm text-slate-700"><input type="checkbox" name="legalEntityConfirmed" required className="mt-1 size-4"/> {fr ? "Je confirme que l'entreprise est une entité légalement constituée et peux fournir les justificatifs demandés. *" : "I confirm the company is a legally established entity and can provide supporting documents. *"}</label>
      <label className="flex items-start gap-3 text-sm text-slate-700"><input type="checkbox" name="policyAcceptance" required className="mt-1 size-4"/> {fr ? "J'accepte que la demande soit examinée selon les politiques du registre .dj. *" : "I agree that this application will be assessed under .dj Registry policies. *"}</label>
      <button disabled={busy} className="rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? (fr ? "Envoi…" : "Submitting…") : (fr ? "Envoyer la demande" : "Submit application")}</button>
      {message && <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-950">{message}</p>}
    </form>
  );
}
