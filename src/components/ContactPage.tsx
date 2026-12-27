"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";

export function ContactPage({ locale }: { locale: Locale }) {
  const isFrench = locale === "fr";
  const [notice, setNotice] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(true);
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#102B60] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0870C0] focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-1.5 block text-xs font-bold tracking-wide text-[#28415F]";

  const selectClass =
    "w-full rounded-xl border border-slate-200 bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#102B60] outline-none transition focus:border-[#0870C0] focus:bg-white focus:ring-4 focus:ring-blue-100";

  return (
    <section className="relative mx-auto my-6 max-w-6xl overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br from-[#0B2B5A] via-[#102B60] to-[#0A3970] px-4 py-6 shadow-xl shadow-blue-950/10 sm:my-8 sm:px-6 sm:py-8 lg:px-8">

      {/* Décoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-36 h-80 w-80 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-28 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div className="relative">

        {/* En-tête */}
        <div className="mb-6 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-200">
              NIC .DJ · {isFrench ? "Contact" : "Contact"}
            </span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            {isFrench
              ? "Nous sommes à votre écoute"
              : "How can we help you?"}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
            {isFrench
              ? "Une question concernant le registre .DJ, les noms de domaine ou nos services ? Notre équipe est à votre disposition."
              : "Do you have a question about the .DJ registry, domain names or our services? Our team is here to help."}
          </p>

          <div className="mt-4 flex h-1 w-24 overflow-hidden rounded-full">
            <span className="w-1/3 bg-sky-400" />
            <span className="w-1/3 bg-emerald-500" />
            <span className="w-1/3 bg-red-500" />
          </div>
        </div>

        {/* Contenu principal */}
        <div className="grid items-start gap-5 lg:grid-cols-[1.55fr_0.85fr]">

          {/* FORMULAIRE */}
          <div className="min-w-0 rounded-2xl border border-white/70 bg-white p-4 shadow-xl shadow-blue-950/10 sm:p-6">

            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-600">
                  {isFrench ? "ÉCRIVEZ-NOUS" : "GET IN TOUCH"}
                </span>

                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#062653]">
                  {isFrench
                    ? "Envoyez-nous un message"
                    : "Send us a message"}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  {isFrench
                    ? "Les champs marqués d'un astérisque sont obligatoires."
                    : "Fields marked with an asterisk are required."}
                </p>
              </div>

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-800 sm:flex">
                ✉
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Identité */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    {isFrench ? "Nom complet *" : "Full name *"}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    autoComplete="name"
                    className={inputClass}
                    placeholder={isFrench ? "Votre nom complet" : "Your full name"}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    {isFrench ? "Adresse e-mail *" : "Email address *"}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputClass}
                    placeholder="exemple@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    {isFrench ? "Téléphone" : "Phone"}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                    placeholder="+253"
                  />
                </div>

                <div>
                  <label htmlFor="contact-organization" className={labelClass}>
                    {isFrench ? "Organisation" : "Organization"}
                  </label>
                  <input
                    id="contact-organization"
                    name="organization"
                    autoComplete="organization"
                    className={inputClass}
                    placeholder={isFrench ? "Votre organisation" : "Your organization"}
                  />
                </div>
              </div>

              {/* Catégories */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-department" className={labelClass}>
                    {isFrench ? "Service concerné *" : "Department *"}
                  </label>
                  <select
                    id="contact-department"
                    name="department"
                    required
                    defaultValue=""
                    className={selectClass}
                  >
                    <option value="" disabled>
                      {isFrench ? "Sélectionner un service" : "Select a department"}
                    </option>
                    <option value="registry">
                      {isFrench ? "Registre .DJ" : ".DJ Registry"}
                    </option>
                    <option value="technical">
                      {isFrench ? "Support technique" : "Technical support"}
                    </option>
                    <option value="registrars">
                      {isFrench
                        ? "Accréditation des bureaux d'enregistrement"
                        : "Registrar accreditation"}
                    </option>
                    <option value="partnerships">
                      {isFrench
                        ? "Communication et partenariats"
                        : "Communications and partnerships"}
                    </option>
                    <option value="other">
                      {isFrench ? "Autre" : "Other"}
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-type" className={labelClass}>
                    {isFrench ? "Type de demande *" : "Request type *"}
                  </label>
                  <select
                    id="contact-type"
                    name="type"
                    required
                    defaultValue=""
                    className={selectClass}
                  >
                    <option value="" disabled>
                      {isFrench ? "Sélectionner un type" : "Select a request type"}
                    </option>
                    <option value="information">
                      {isFrench ? "Demande d'information" : "Information request"}
                    </option>
                    <option value="support">
                      {isFrench ? "Assistance technique" : "Technical assistance"}
                    </option>
                    <option value="partnership">
                      {isFrench ? "Partenariat" : "Partnership"}
                    </option>
                    <option value="complaint">
                      {isFrench ? "Réclamation" : "Complaint"}
                    </option>
                    <option value="other">
                      {isFrench ? "Autre" : "Other"}
                    </option>
                  </select>
                </div>
              </div>

              {/* Sujet */}
              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  {isFrench ? "Sujet *" : "Subject *"}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  required
                  className={inputClass}
                  placeholder={isFrench ? "Objet de votre demande" : "Subject of your request"}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  {isFrench ? "Votre message *" : "Your message *"}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  className={`${inputClass} min-h-[110px] resize-y`}
                  placeholder={
                    isFrench
                      ? "Décrivez votre demande en quelques lignes..."
                      : "Describe your request in a few lines..."
                  }
                />
              </div>

              {/* Notice existante */}
              {notice && (
                <div
                  role="status"
                  className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm leading-6 text-amber-800"
                >
                  {isFrench
                    ? "Le formulaire n'est pas encore activé. Pour le moment, veuillez nous contacter directement par e-mail ou par téléphone."
                    : "This form is not active yet. Please contact us directly by email or phone for now."}
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-5 text-slate-400">
                  {isFrench
                    ? "Merci de fournir des informations exactes."
                    : "Please provide accurate information."}
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#07529A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[#062653] focus:outline-none focus:ring-4 focus:ring-blue-200"
                >
                  {isFrench ? "Envoyer ma demande" : "Submit request"}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </div>

          {/* COLONNE INFORMATIONS */}
          <aside className="flex min-w-0 flex-col gap-4">

            {/* Coordonnées */}
            <div className="rounded-2xl border border-sky-300/20 bg-[#0D2347] p-5 text-white shadow-xl shadow-blue-950/15 sm:p-6">

              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-300">
                NIC .DJ · DJIBOUTI
              </span>

              <h2 className="mt-2 text-xl font-extrabold text-white">
                {isFrench ? "Nos coordonnées" : "Contact information"}
              </h2>

              <p className="mt-2 text-xs leading-6 text-blue-100/80">
                {isFrench
                  ? "Contactez directement le registre national NIC .DJ."
                  : "Get in touch directly with the NIC .DJ national registry."}
              </p>

              <div className="mt-5 space-y-4">

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base text-emerald-300">
                    📍
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      {isFrench ? "Adresse" : "Address"}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white">
                      3, Boulevard George Pompidou,
                      <br />
                      BP 2105, Djibouti,
                      <br />
                      Republic of Djibouti.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base text-emerald-300">
                    ☎
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      {isFrench ? "Téléphone" : "Phone"}
                    </p>
                    <a
                      href="tel:+25321321290"
                      className="mt-1 block text-sm text-white transition hover:text-emerald-300"
                    >
                      +253 21 32 12 90
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base text-emerald-300">
                    ✉
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      E-mail
                    </p>
                    <a
                      href="mailto:info@nicdj.dj"
                      className="mt-1 block break-all text-sm text-white transition hover:text-emerald-300"
                    >
                      info@nicdj.dj
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base text-emerald-300">
                    ↗
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      {isFrench ? "Site web" : "Website"}
                    </p>
                    <a
                      href="https://nicdj.dj"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block text-sm text-white transition hover:text-emerald-300"
                    >
                      nicdj.dj
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte registrar */}
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-[#EDF5FF] p-5 shadow-sm sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEBFC] text-lg text-[#07529A]">
                🌐
              </div>

              <h3 className="mt-3 text-base font-extrabold leading-6 text-[#062653]">
                {isFrench
                  ? "Vous souhaitez enregistrer un nom de domaine ?"
                  : "Looking to register a domain name?"}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {isFrench
                  ? "Consultez la liste des bureaux d'enregistrement accrédités pour choisir votre partenaire .DJ."
                  : "Browse the list of accredited registrars to choose your .DJ domain partner."}
              </p>

              <a
                href={`/${locale}/registrars`}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#062653] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#07529A]"
              >
                {isFrench ? "Voir les registrars" : "View registrars"}
                <span>→</span>
              </a>
            </div>

            {/* Carte d'assistance */}
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg">
                ✓
              </div>
              <p className="text-xs leading-5 text-emerald-900">
                {isFrench
                  ? "Pour une demande plus précise, sélectionnez le service concerné dans le formulaire."
                  : "For a more specific enquiry, select the relevant department in the form."}
              </p>
            </div>

          </aside>
        </div>

        {/* Pied de carte */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 text-[11px] text-blue-100/70 sm:flex-row sm:items-center sm:justify-between">
          <span>NIC .DJ — {isFrench ? "Registre national des noms de domaine" : "National domain name registry"}</span>
          <span>{isFrench ? "Djibouti" : "Djibouti"}</span>
        </div>
      </div>
    </section>
  );
}