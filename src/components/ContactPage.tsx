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

  return (
    <section className="mx-auto max-w-6xl rounded-2xl bg-[#102B60] px-8 py-10">
      <div className="mb-10 max-w-3xl">
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#269B35]">
          NIC DJ
        </span>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {isFrench ? "Nous sommes à votre écoute" : "How can we help you?"}
        </h1>

        <p className="mt-4 text-base leading-7 text-blue-100">
          {isFrench
            ? "Une question concernant le registre .DJ, les noms de domaine ou nos services ? Notre équipe est à votre disposition."
            : "Do you have a question about the .DJ registry, domain names or our services? Our team is here to help."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_0.85fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {isFrench ? "Envoyez-nous un message" : "Send us a message"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {isFrench
              ? "Les champs marqués d'un astérisque sont obligatoires."
              : "Fields marked with an asterisk are required."}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-slate-700">
                  {isFrench ? "Nom complet *" : "Full name *"}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  placeholder={isFrench ? "Votre nom complet" : "Your full name"}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-slate-700">
                  {isFrench ? "Adresse e-mail *" : "Email address *"}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  placeholder="exemple@email.com"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold text-slate-700">
                  {isFrench ? "Téléphone" : "Phone"}
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  placeholder="+253"
                />
              </div>

              <div>
                <label htmlFor="contact-organization" className="mb-2 block text-sm font-semibold text-slate-700">
                  {isFrench ? "Organisation" : "Organization"}
                </label>
                <input
                  id="contact-organization"
                  name="organization"
                  autoComplete="organization"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  placeholder={isFrench ? "Votre organisation" : "Your organization"}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-department" className="mb-2 block text-sm font-semibold text-slate-700">
                  {isFrench ? "Service concerné *" : "Department *"}
                </label>
                <select
                  id="contact-department"
                  name="department"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>{isFrench ? "Sélectionner un service" : "Select a department"}</option>
                  <option value="registry">{isFrench ? "Registre .DJ" : ".DJ Registry"}</option>
                  <option value="technical">{isFrench ? "Support technique" : "Technical support"}</option>
                  <option value="registrars">{isFrench ? "Accréditation des bureaux d'enregistrement" : "Registrar accreditation"}</option>
                  <option value="partnerships">{isFrench ? "Communication et partenariats" : "Communications and partnerships"}</option>
                  <option value="other">{isFrench ? "Autre" : "Other"}</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-type" className="mb-2 block text-sm font-semibold text-slate-700">
                  {isFrench ? "Type de demande *" : "Request type *"}
                </label>
                <select
                  id="contact-type"
                  name="type"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>{isFrench ? "Sélectionner un type" : "Select a request type"}</option>
                  <option value="information">{isFrench ? "Demande d'information" : "Information request"}</option>
                  <option value="support">{isFrench ? "Assistance technique" : "Technical assistance"}</option>
                  <option value="partnership">{isFrench ? "Partenariat" : "Partnership"}</option>
                  <option value="complaint">{isFrench ? "Réclamation" : "Complaint"}</option>
                  <option value="other">{isFrench ? "Autre" : "Other"}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-slate-700">
                {isFrench ? "Sujet *" : "Subject *"}
              </label>
              <input
                id="contact-subject"
                name="subject"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                placeholder={isFrench ? "Objet de votre demande" : "Subject of your request"}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-slate-700">
                {isFrench ? "Votre message *" : "Your message *"}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                placeholder={isFrench ? "Écrivez votre message ici..." : "Write your message here..."}
              />
            </div>

            {notice && (
              <div role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                {isFrench
                  ? "Le formulaire n'est pas encore activé. Pour le moment, veuillez nous contacter directement par e-mail ou par téléphone."
                  : "This form is not active yet. Please contact us directly by email or phone for now."}
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-lg bg-blue-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
            >
              {isFrench ? "Envoyer ma demande" : "Submit request"}
              <span className="ml-2" aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:p-7">
            <h2 className="text-xl font-bold">
              {isFrench ? "Nos coordonnées" : "Contact information"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {isFrench
                ? "Contactez directement le registre national NIC DJ."
                : "Get in touch directly with the NIC DJ national registry."}
            </p>

            <div className="mt-7 space-y-6 text-sm">
              <div>
                <p className="mb-1 font-semibold text-blue-300">{isFrench ? "Adresse" : "Address"}</p>
                <p className="leading-6 text-slate-100">
                  3, Boulevard George Pompidou,<br />
                  BP 2105, Djibouti,<br />
                  Republic of Djibouti.
                </p>
              </div>

              <div>
                <p className="mb-1 font-semibold text-blue-300">{isFrench ? "Téléphone" : "Phone"}</p>
                <a href="tel:+25321321290" className="text-slate-100 hover:text-white">
                  +253 21 32 12 90
                </a>
              </div>

              <div>
                <p className="mb-1 font-semibold text-blue-300">E-mail</p>
                <a href="mailto:info@nicdj.dj" className="break-all text-slate-100 hover:text-white">
                  info@nicdj.dj
                </a>
              </div>

              <div>
                <p className="mb-1 font-semibold text-blue-300">{isFrench ? "Site web" : "Website"}</p>
                <a href="https://nicdj.dj" target="_blank" rel="noreferrer" className="text-slate-100 hover:text-white">
                  nicdj.dj
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <h3 className="font-bold text-slate-900">
              {isFrench ? "Vous souhaitez enregistrer un nom de domaine ?" : "Looking to register a domain name?"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {isFrench
                ? "Pour enregistrer un nom de domaine .DJ, consultez la liste des bureaux d'enregistrement."
                : "To register a .DJ domain name, consult the list of accredited registrars."}
            </p>
            <a
              href={`/${locale}/registrars`}
              className="mt-4 inline-flex font-semibold text-blue-800 hover:text-blue-950"
            >
              {isFrench ? "Voir les bureaux d'enregistrement" : "View registrars"} →
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}