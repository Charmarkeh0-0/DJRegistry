import { describe, expect, it } from "vitest";
import { contactMessageSchema, invalidFields } from "@/lib/contact-form";
import { getContact } from "@/lib/content";

const valid = {
  name: "Amina Hassan",
  email: "amina@example.dj",
  organisation: "",
  subject: "general",
  message: "Bonjour, j'ai une question sur le .dj.",
  consent: true,
  website: "",
};

describe("contact details", () => {
  it("are valid and translated", () => {
    for (const locale of ["fr", "en"] as const) {
      const contact = getContact(locale);
      expect(contact.phones.length).toBeGreaterThan(0);
      expect(contact.physicalAddress).not.toBe("");
      expect(contact.hours).not.toBe("");
    }
  });
});

describe("contact form", () => {
  it("accepts a complete message", () => {
    expect(contactMessageSchema.safeParse(valid).success).toBe(true);
  });

  it("lists the invalid fields in form order", () => {
    const result = contactMessageSchema.safeParse({ ...valid, email: "nope", message: "short", consent: false });
    expect(result.success).toBe(false);
    if (!result.success) expect(invalidFields(result.error)).toEqual(["email", "message", "consent"]);
  });

  it("rejects a filled honeypot", () => {
    expect(contactMessageSchema.safeParse({ ...valid, website: "https://spam.example" }).success).toBe(false);
  });
});
