import { afterEach, describe, expect, it } from "vitest";
import { getRegistry } from "@/lib/registry";
import { MockProvider } from "@/lib/registry/mock-provider";
import { redact, searchDomain, whoisLookup } from "@/lib/registry/service";

const registry = new MockProvider();

describe("searchDomain", () => {
  it("reports an available name with alternatives in the other zones", async () => {
    const response = await searchDomain("free-name", "dj", registry);
    expect(response).toMatchObject({ ok: true, result: { domain: "free-name.dj", status: "available" } });
    if (!response.ok) return;
    expect(response.alternatives.map((alt) => alt.domain)).toEqual([
      "free-name.com.dj",
      "free-name.org.dj",
      "free-name.gouv.dj",
    ]);
  });

  it("reports a reserved future zone label", async () => {
    const response = await searchDomain("com.dj", undefined, registry);
    expect(response).toMatchObject({ ok: true, result: { status: "reserved" } });
  });

  it("reports a registered name", async () => {
    const response = await searchDomain("example.dj", undefined, registry);
    expect(response).toMatchObject({ ok: true, result: { status: "registered" } });
  });

  it("reports a reserved name", async () => {
    const response = await searchDomain("nic", "dj", registry);
    expect(response).toMatchObject({ ok: true, result: { status: "reserved" } });
  });

  it("returns the validation error for an invalid name", async () => {
    expect(await searchDomain("-bad-", undefined, registry)).toEqual({ ok: false, error: "hyphenPosition" });
  });
});

describe("whoisLookup", () => {
  it("returns organisation details", async () => {
    const response = await whoisLookup("example.dj", registry);
    expect(response).toMatchObject({
      ok: true,
      record: { domain: "example.dj", registrant: { kind: "organization", name: "Example Organisation SARL" } },
    });
  });

  it("hides the name of private individuals", async () => {
    const response = await whoisLookup("boutique.dj", registry);
    expect(response).toMatchObject({ ok: true, record: { registrant: { kind: "individual", name: null } } });
  });

  it("returns null for a name that is not registered", async () => {
    expect(await whoisLookup("not-registered.dj", registry)).toMatchObject({ ok: true, record: null });
  });

  it("does not modify the mock data when redacting", async () => {
    const record = await registry.lookupDomain("boutique.dj");
    expect(record).not.toBeNull();
    redact(record!);
    expect((await registry.lookupDomain("boutique.dj"))?.registrant.name).toBe("Private Person");
  });
});

describe("getRegistry", () => {
  const original = process.env.REGISTRY_PROVIDER;
  afterEach(() => {
    if (original === undefined) delete process.env.REGISTRY_PROVIDER;
    else process.env.REGISTRY_PROVIDER = original;
  });

  it("uses the mock by default", () => {
    delete process.env.REGISTRY_PROVIDER;
    expect(getRegistry()).toBeInstanceOf(MockProvider);
  });

  it("fails clearly for providers that don't exist yet", () => {
    process.env.REGISTRY_PROVIDER = "cocca";
    expect(() => getRegistry()).toThrow(/not implemented/);
    process.env.REGISTRY_PROVIDER = "other";
    expect(() => getRegistry()).toThrow(/Unknown/);
  });
});
