"use client";

import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { type ContactField, contactMessageSchema, contactSubjects, invalidFields } from "@/lib/contact-form";
import { CheckIcon, InfoIcon, WarningIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "invalid" | "failed";

/**
 * Contact form. Checks the fields in the browser, then posts them to /api/contact,
 * which checks them again. PLACEHOLDER: messages are not delivered yet (see the API route).
 */
export function ContactForm({
  locale,
  t,
  email,
}: {
  locale: Locale;
  /** Only the form texts, so the whole dictionary is not sent to the browser. */
  t: Dictionary["contactPage"]["form"];
  email: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactField[]>([]);

  function showErrors(fields: ContactField[]) {
    setErrors(fields);
    setStatus("invalid");
    if (fields[0]) formRef.current?.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? "").trim(),
      organisation: String(data.get("organisation") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
    };

    const parsed = contactMessageSchema.safeParse(values);
    if (!parsed.success && !values.website) return showErrors(invalidFields(parsed.error));

    setErrors([]);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok: boolean; fields?: ContactField[] };
      if (result.ok) {
        setStatus("sent");
        formRef.current?.reset();
      } else if (result.fields?.length) {
        showErrors(result.fields);
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  const fieldError = (field: ContactField) =>
    errors.includes(field) ? (
      <p id={`contact-${field}-error`} className="mt-1 text-sm font-medium text-red-700">
        {t.errors[field]}
      </p>
    ) : null;
  const invalidProps = (field: ContactField) =>
    errors.includes(field)
      ? { "aria-invalid": true as const, "aria-describedby": `contact-${field}-error` }
      : {};
  const inputClass =
    "mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 aria-invalid:border-red-600";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-4">
      <p role="note" className="flex items-start gap-2 rounded-lg bg-primary-50 p-3 text-sm text-primary-900">
        <InfoIcon className="mt-0.5 shrink-0" />
        <span>{format(t.demoNotice, { email })}</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium">
            {t.name} <span className="text-muted">({t.required})</span>
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} className={inputClass} {...invalidProps("name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium">
            {t.email} <span className="text-muted">({t.required})</span>
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} className={inputClass} {...invalidProps("email")} />
          {fieldError("email")}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-organisation" className="text-sm font-medium">
            {t.organisation}
          </label>
          <input id="contact-organisation" name="organisation" type="text" autoComplete="organization" maxLength={150} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-subject" className="text-sm font-medium">
            {t.subject} <span className="text-muted">({t.required})</span>
          </label>
          <select id="contact-subject" name="subject" defaultValue="" className={inputClass} {...invalidProps("subject")}>
            <option value="" disabled>
              {t.chooseSubject}
            </option>
            {contactSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {t.subjects[subject]}
              </option>
            ))}
          </select>
          {fieldError("subject")}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium">
          {t.message} <span className="text-muted">({t.required})</span>
        </label>
        <textarea id="contact-message" name="message" rows={6} maxLength={5000} className={inputClass} {...invalidProps("message")} />
        {fieldError("message")}
      </div>

      {/* Honeypot: invisible to people and screen readers, often filled by spam bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-2 text-sm">
          <input name="consent" type="checkbox" className="mt-0.5 size-4 shrink-0 accent-primary-700" {...invalidProps("consent")} />
          <span>
            {t.consent}{" "}
            <Link href={`/${locale}/privacy`} className="font-medium text-primary-700 underline">
              {t.privacyLink}
            </Link>
          </span>
        </label>
        {fieldError("consent")}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-primary-700 px-6 py-3 font-semibold text-white hover:bg-primary-900 disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>

      <div aria-live="polite" role="status">
        {status === "sent" && (
          <p className="flex items-start gap-2 rounded-lg bg-secondary-50 p-3 text-sm font-medium text-secondary-700">
            <CheckIcon className="mt-0.5 shrink-0" />
            {t.success}
          </p>
        )}
        {status === "invalid" && (
          <p className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">
            <WarningIcon className="mt-0.5 shrink-0" />
            {t.invalid}
          </p>
        )}
        {status === "failed" && (
          <p className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">
            <WarningIcon className="mt-0.5 shrink-0" />
            {format(t.failed, { email })}
          </p>
        )}
      </div>
    </form>
  );
}
