import { contactMessageSchema, invalidFields } from "@/lib/contact-form";

// POST /api/contact  (JSON body: name, email, organisation?, subject, message, consent, website)
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, fields: [] }, { status: 400 });
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot means a bot: answer as if everything went fine, and drop the message.
    const honeypot = (body as { website?: unknown } | null)?.website;
    if (typeof honeypot === "string" && honeypot.length > 0) return Response.json({ ok: true, delivered: false });
    return Response.json({ ok: false, fields: invalidFields(parsed.error) }, { status: 400 });
  }

  // PLACEHOLDER (E-18): messages are validated but not delivered yet. At go-live, send them by
  // email to the address in content/data/contact.json (SMTP on the Djibouti Telecom server),
  // with rate limiting in Nginx. Never log the message: it contains personal data.
  return Response.json({ ok: true, delivered: false });
}
