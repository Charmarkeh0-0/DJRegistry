import { z } from "zod";

/** Topics offered in the contact form; labels are in the dictionaries (`contactPage.form.subjects`). */
export const contactSubjects = ["general", "registrar", "technical", "abuse", "press"] as const;
export type ContactSubject = (typeof contactSubjects)[number];

/** Shared by the form (instant feedback) and /api/contact (the check that counts). */
export const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  organisation: z.string().trim().max(150).optional().default(""),
  subject: z.enum(contactSubjects),
  message: z.string().trim().min(10).max(5000),
  consent: z.literal(true),
  // Honeypot: hidden from people, often filled by spam bots. Must stay empty.
  website: z.string().max(0).optional().default(""),
});

export type ContactMessage = z.infer<typeof contactMessageSchema>;
export type ContactField = "name" | "email" | "subject" | "message" | "consent";

/** Names of the invalid fields, in form order. */
export function invalidFields(error: z.ZodError): ContactField[] {
  const order: ContactField[] = ["name", "email", "subject", "message", "consent"];
  const bad = new Set(error.issues.map((issue) => String(issue.path[0])));
  return order.filter((field) => bad.has(field));
}
