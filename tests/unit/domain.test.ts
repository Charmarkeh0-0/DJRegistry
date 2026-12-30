import { describe, expect, it } from "vitest";
import { parseDomain } from "@/lib/domain/validate";

describe("parseDomain", () => {
  it.each([
    ["example", "example.dj"],
    ["Example", "example.dj"],
    ["  example.dj  ", "example.dj"],
    ["example.dj.", "example.dj"],
    ["https://www.example.dj/some/page?x=1", "example.dj"],
    ["shop.example.dj", "example.dj"],
    ["my-site-2", "my-site-2.dj"],
    ["abc", "abc.dj"],
    ["com.dj", "com.dj"],
    ["example.com.dj", "example.com.dj"],
    ["www.example.org.dj", "example.org.dj"],
    ["example.gouv.dj", "example.gouv.dj"],
    ["a".repeat(63), `${"a".repeat(63)}.dj`],
  ])("accepts %j as %s", (input, fqdn) => {
    const result = parseDomain(input);
    expect(result).toEqual({ ok: true, domain: expect.objectContaining({ fqdn }) });
  });

  it("splits the label and the zone", () => {
    expect(parseDomain("example.dj")).toEqual({
      ok: true,
      domain: { label: "example", zone: "dj", fqdn: "example.dj" },
    });
  });

  it.each([
    ["", "empty"],
    ["   ", "empty"],
    ["a", "tooShort"],
    ["ab", "tooShort"],
    ["a".repeat(64), "tooLong"],
    ["ex ample", "invalidCharacters"],
    ["ex_ample", "invalidCharacters"],
    ["-example", "hyphenPosition"],
    ["example-", "hyphenPosition"],
    ["example.com", "notDj"],
    ["example.fr", "notDj"],
    ["café", "idnNotSupported"],
    ["xn--caf-dma", "idnNotSupported"],
    ["example.edu.dj", "secondLevel"],
  ])("rejects %j with %s", (input, error) => {
    expect(parseDomain(input)).toEqual({ ok: false, error });
  });
});
