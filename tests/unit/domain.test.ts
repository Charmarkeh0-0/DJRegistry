import { describe, expect, it } from "vitest";
import { parseDomain } from "@/lib/domain/validate";

describe("parseDomain", () => {
  it.each([
    ["example", "example.dj"],
    ["Example", "example.dj"],
    ["  example.dj  ", "example.dj"],
    ["example.dj.", "example.dj"],
    ["https://www.example.dj/some/page?x=1", "example.dj"],
    ["example.com.dj", "example.com.dj"],
    ["shop.example.dj", "example.dj"],
    ["my-site-2", "my-site-2.dj"],
    ["ab", "ab.dj"],
    ["a".repeat(63), `${"a".repeat(63)}.dj`],
  ])("accepts %j as %s", (input, fqdn) => {
    const result = parseDomain(input);
    expect(result).toEqual({ ok: true, domain: expect.objectContaining({ fqdn }) });
  });

  it("splits the label and the zone", () => {
    expect(parseDomain("example.org.dj")).toEqual({
      ok: true,
      domain: { label: "example", zone: "org.dj", fqdn: "example.org.dj" },
    });
  });

  it("uses the fallback zone when none is typed", () => {
    expect(parseDomain("example", "com.dj")).toEqual({
      ok: true,
      domain: { label: "example", zone: "com.dj", fqdn: "example.com.dj" },
    });
  });

  it("prefers the zone typed by the visitor over the fallback", () => {
    const result = parseDomain("example.org.dj", "com.dj");
    expect(result.ok && result.domain.zone).toBe("org.dj");
  });

  it.each([
    ["", "empty"],
    ["   ", "empty"],
    ["a", "tooShort"],
    ["a".repeat(64), "tooLong"],
    ["ex ample", "invalidCharacters"],
    ["ex_ample", "invalidCharacters"],
    ["-example", "hyphenPosition"],
    ["example-", "hyphenPosition"],
    ["example.com", "notDj"],
    ["example.fr", "notDj"],
    ["café", "idnNotSupported"],
    ["xn--caf-dma", "idnNotSupported"],
  ])("rejects %j with %s", (input, error) => {
    expect(parseDomain(input)).toEqual({ ok: false, error });
  });
});
