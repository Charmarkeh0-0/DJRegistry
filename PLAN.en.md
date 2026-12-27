# .dj Registry Website — Project Plan

> **Language:** English · [Version française](PLAN.fr.md)
>
> Living document. Any change must be mirrored in `PLAN.fr.md` in the same pull request.

## Contents

1. [Vision & goals](#1-vision--goals)
2. [Benchmark](#2-benchmark)
3. [Scope](#3-scope)
4. [Site map](#4-site-map)
5. [Architecture & stack](#5-architecture--stack)
6. [Workstreams](#6-workstreams)
7. [Phases](#7-phases)
8. [Epics](#8-epics)
9. [Collaboration](#9-collaboration)
10. [Non-functional requirements](#10-non-functional-requirements)
11. [Risks & open questions](#11-risks--open-questions)
12. [Glossary](#12-glossary)

---

## 1. Vision & goals

Djibouti Telecom operates the **.dj** ccTLD but, unlike [cctld.sn](https://www.cctld.sn/) or [afnic.fr](https://www.afnic.fr/en/), has no public registry website. This project builds one: the official reference for .dj.

The site must let visitors:

- check whether a **.dj domain is available**;
- **look up** a registered domain (WHOIS/RDAP);
- find an **accredited registrar** and learn how to become one;
- read the **policies** (naming charter, disputes, data protection);
- follow **news**, read the FAQ and documentation.

It must be **bilingual (FR/EN)**, accessible, fast, secure, and maintainable for years by a small team.

**Audiences:** public and businesses, registrars, rights holders and lawyers, government and international bodies (ICANN, IANA, AfTLD), press.

---

## 2. Benchmark

To be re-checked in Phase 0.

| Feature | cctld.sn | afnic.fr | .dj | Phase |
|---|---|---|---|---|
| Availability search | ✅ | ✅ | ✅ | 1 (mock) → 3 (live) |
| WHOIS / RDAP lookup | ✅ | ✅ | ✅ | 1 (mock) → 3 (live) |
| Registrar directory + accreditation | ✅ | ✅ | ✅ | 1 |
| Policies, disputes | ✅ | ✅ | ✅ | 1 |
| News, FAQ, documentation | ✅ | ✅ | ✅ | 1 |
| Multilingual | FR | FR/EN | FR/EN | 1 |
| DNSSEC / technical pages | ✅ | ✅ | ✅ | 2 |
| Statistics | partial | ✅ | ✅ | 3 |
| Registrar extranet, newsletter | ✅ | ✅ | later | 4 |

---

## 3. Scope

**In scope:** the public bilingual website, availability search and WHOIS/RDAP lookup (against a mock registry until CoCCA is ready), a deploy script to Djibouti Telecom's server, CI and monitoring.

**Out of scope for now:** the registry back-end (**CoCCA**, operated separately), EPP, DNS/DNSSEC operations, registrar extranet, online payment, other languages (the design must allow adding Arabic, including right-to-left, later).

---

## 4. Site map

```
/ (fr | en)
├── Home                 Search bar, key messages, latest news
├── Domain search        Availability + suggestions + link to registrars
├── WHOIS / RDAP         Lookup form, results, anti-abuse
├── Get a .dj domain     How it works · .dj extensions · Renewal & transfer
├── Registrars           Registrar area · Directory · Become a registrar
├── Resources & Policies One hub page:
│     Policies           Naming charter · Registration rules & reserved names
│                        · Dispute resolution · Data protection · Terms
│                        · Abuse · Acceptable use
│     Resources          FAQ · Documentation · Glossary · DNS & DNSSEC · Downloads
├── News                 List, articles, RSS
├── Statistics           (Phase 3)
├── About                The .dj domain, governance, partners
├── Contact
├── Login                Registrar login (form only, connected in Phase 4)
└── Legal notice · Privacy · Accessibility
```

---

## 5. Architecture & stack

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript** | One typed language for the whole project |
| Framework | **Next.js** (App Router) | Pre-rendered pages (fast, SEO), small server part for search/WHOIS, built-in i18n routing (`/fr`, `/en`) |
| Content | **Markdown + JSON/YAML** in `content/` | Versioned and reviewed like code |
| Styling | **Tailwind CSS** + internal components | Consistent NIC .dj branding ([brand guide](docs/design/brand.md)) |
| Tests | **Vitest**, **Playwright**, **axe** | Unit, end-to-end, accessibility |
| Deployment | **Deploy script** (build, copy, restart) + **Nginx** (TLS, rate limiting) | Simple, no extra tooling on the server |
| CI | **GitHub Actions** | Lint, typecheck, tests, build on every pull request |

Final choices are recorded as ADRs in `docs/adr/`. The deploy script (`scripts/deploy.sh`, to write) takes the target server as a parameter. Meanwhile, a cPanel test server (**dgstest.dj**, HTTPS) runs the site: `npm run package:cpanel` builds a zip to upload ([runbook](docs/runbooks/deploy-cpanel.md)).

```
Internet → Nginx (TLS, rate limiting) → Next.js (Node.js)
                                         ├── pages built from content/
                                         └── /api/search, /api/whois
                                                  │
                                           RegistryProvider
                                           ├── MockProvider  (now)
                                           └── CoccaProvider (Phase 3) → CoCCA
```

**Key rule — registry adapter:** pages never call the registry directly. Everything goes through one interface:

```ts
interface RegistryProvider {
  checkAvailability(name: string): Promise<AvailabilityResult>;
  lookupDomain(name: string): Promise<DomainRecord | null>; // RDAP-shaped
  getStatistics?(): Promise<RegistryStats>;                 // Phase 3
}
```

The provider is selected by `REGISTRY_PROVIDER=mock|cocca`. Domain name validation lives in one shared, tested module.

**Repository layout:**

```
content/{fr,en}/   content/data/   public/
src/app/[locale]/  src/app/api/    src/components/
src/lib/registry/  src/lib/domain/ src/i18n/
tests/  scripts/  nginx/  docs/adr/  docs/runbooks/  .github/
```

---

## 6. Workstreams

Each workstream (WS) has one owner.

| ID | Workstream | Owner | Deliverables |
|---|---|---|---|
| WS1 | DevOps | _TBD_ | Repo, CI, deploy script, server setup (Nginx, TLS), monitoring |
| WS2 | Design & UX | _TBD_ | Wireframes, mockups, NIC .dj branding, components, accessibility |
| WS3 | Front-end & i18n | _TBD_ | Pages, FR/EN, SEO |
| WS4 | Content structure | _TBD_ | `content/` format, validation, FR/EN completeness check, contribution guide |
| WS5 | Registry services | _TBD_ | Adapter, mock, search & WHOIS, anti-abuse, CoCCA integration |
| WS6 | Content & legal | _TBD (non-dev)_ | Policies with DT legal, texts, translations, registrar data |
| WS7 | Security & quality | _TBD_ | Security headers, audits, e2e/accessibility tests |

**Suggested split:**

| Team | Person A | Person B | Person C | Person D |
|---|---|---|---|---|
| 2 | WS1, WS4, WS5, WS7 | WS2, WS3 | | |
| 3 | WS1, WS7 | WS4, WS5 | WS2, WS3 | |
| 4 | WS1, WS7 | WS5 | WS4 | WS2, WS3 |

WS6 should be owned outside the dev team (communication/legal) and start in Phase 0: content is usually the bottleneck. The content team writes texts; developers integrate them via pull request.

---

## 7. Phases

No dates. Sizes: **S** ≈ weeks, **M** ≈ 1–2 months, **L** ≈ 2+ months.

> **Current status (2026-12-20): Phase 1 in progress — the site runs locally and on the dgstest.dj test server; most texts are still placeholders ([content inventory](docs/content-inventory.md)).** Phase 0 only waits for the benchmark check, branch protection and content owners. Epic-level detail in the Status column of §8.

**Phase 0 — Setup (S)** — 🟡 in progress
Repo, templates, CI on an empty app; initial ADRs; NIC .dj brand guide; wireframes; infrastructure requested from DT IT; content inventory started with legal.
*Done when:* CI runs, wireframes approved, infra requested, content owners named.

*Progress:*
- ✅ Repo, conventions, templates ([CONTRIBUTING.md](CONTRIBUTING.md)), CODEOWNERS (placeholder owners to replace).
- ✅ ADRs 0001–0005 ([docs/adr/](docs/adr/)).
- ✅ CI workflow (lint, typecheck, tests, build); check that it runs on GitHub (Actions tab). Branch protection still to configure: a push straight to `main` broke the build once (2026-12-20).
- ✅ Wireframes approved ([docs/design/wireframes.md](docs/design/wireframes.md)).
- 🟡 Brand guide, user stories and benchmark drafted ([docs/design/](docs/design/)). Benchmark to verify on the live sites; SVG logo versions needed.
- ✅ Server ready at Djibouti Telecom (deployment comes later, in Phase 2). cPanel test server dgstest.dj in use.
- 🟡 Content inventory drafted ([docs/content-inventory.md](docs/content-inventory.md)): 12 pages to write, 10 drafts to confirm, documents to produce. Content owners and legal contact still to name.

**Phase 1 — MVP (L)** — 🟡 in progress
Next.js skeleton with FR/EN; design system; `content/` structure; registry adapter + mock; availability search; WHOIS/RDAP with rate limiting & captcha; registrar directory; policies, FAQ, news, about, contact, legal pages.
*Done when:* all pages exist in FR and EN and run locally, search and WHOIS work against the mock, tests pass.

*Progress:*
- ✅ Every page of the site map (§4) exists in FR and EN, except Statistics (Phase 3). Policies and resources share one hub page.
- ✅ Drafts written from the registry-registrar agreement and comparable registries: abuse, acceptable use, renewal & transfer, become a registrar, DNS & DNSSEC, downloads. Glossary and documentation written. Facts to confirm are listed in the content inventory.
- ✅ Design: photo banners, hero with network animation, Djibouti map in the footer, Djibouti Telecom logo, partner logos, registrar area and login page (form only).
- ✅ Domain search and WHOIS work against the mock registry (try `example.dj`, `boutique.dj`, `nic.dj`), also as JSON at `/api/search` and `/api/whois`.
- ✅ Content in `content/` is checked by tests: same files in FR and EN, valid frontmatter, valid registrar list.
- ✅ 43 unit tests; lint, typecheck and build pass.
- ⬜ Still to do: captcha and rate limiting (E-14), RSS feed (E-17), delivery of contact form messages by email (E-18; the form and its checks exist), self-hosted fonts and SVG logo (E-10), end-to-end and accessibility tests (E-20).

**Phase 2 — Go-live (M)**
Security, accessibility (WCAG 2.1 AA), performance and SEO audits; deploy script and server setup, monitoring, runbooks; DNSSEC/technical pages; content validated by legal; contribution guide.
*Done when:* production is live over HTTPS, audit findings handled, the site is deployed with the script, which is documented in a runbook.

**Phase 3 — CoCCA integration (M)**
CoCCA access and test environment; `CoccaProvider` with contract tests; caching and graceful handling of registry outages; statistics page.
*Done when:* live results in production and a registry outage doesn't break the site.

**Phase 4 — Extensions**
Registrar extranet, newsletter, Arabic version, public API docs, open data statistics.

---

## 8. Epics

Each epic becomes a GitHub milestone or parent issue. IDs are never reused. Status: ✅ done · 🟡 in progress · ⬜ to do.

| ID | Epic | WS | Phase | Status |
|---|---|---|---|---|
| E-01 | Repo, conventions, templates, CODEOWNERS | WS1 | 0 | ✅ |
| E-02 | Initial ADRs | WS1 | 0 | ✅ |
| E-03 | CI pipeline | WS1 | 0 | ✅ |
| E-04 | Benchmark & user stories | WS2 | 0 | 🟡 |
| E-05 | Wireframes & mockups | WS2 | 0 | ✅ |
| E-06 | Infrastructure request (DT IT) | WS1 | 0 | ✅ |
| E-07 | Content inventory | WS6 | 0 | 🟡 |
| E-08 | App skeleton (Next.js) | WS1, WS3 | 1 | ✅ |
| E-09 | FR/EN internationalisation | WS3 | 1 | ✅ |
| E-10 | Design system & layout | WS2, WS3 | 1 | 🟡 |
| E-11 | Content structure & validation | WS4 | 1 | ✅ |
| E-12 | Registry adapter, mock, domain validation | WS5 | 1 | ✅ |
| E-13 | Availability search | WS5, WS3 | 1 | ✅ |
| E-14 | WHOIS/RDAP lookup + anti-abuse | WS5, WS3 | 1 | 🟡 |
| E-15 | Registrar directory & accreditation | WS3, WS6 | 1 | ✅ |
| E-16 | Policies, FAQ, documentation | WS3, WS6 | 1 | ✅ |
| E-17 | News & RSS | WS3 | 1 | 🟡 |
| E-18 | About, contact, legal pages | WS3, WS6 | 1 | 🟡 |
| E-19 | Deploy script & server setup | WS1 | 2 | 🟡 (cPanel test package done) |
| E-20 | E2E & accessibility tests | WS7 | 1 | ⬜ |
| E-21 | Security audit | WS7 | 2 | ⬜ |
| E-22 | Performance & SEO | WS3, WS7 | 2 | ⬜ |
| E-23 | Production, monitoring, runbooks | WS1 | 2 | ⬜ |
| E-24 | Contribution guide | WS4, WS6 | 2 | ⬜ |
| E-25 | Content & translation validation | WS6 | 2 | ⬜ |
| E-26 | Go-live | all | 2 | ⬜ |
| E-27 | CoccaProvider & contract tests | WS5 | 3 | ⬜ |
| E-28 | Caching & outage handling | WS5 | 3 | ⬜ |
| E-29 | Statistics page | WS5, WS3 | 3 | ⬜ |
| E-30 | Phase 4 prioritisation | all | 4 | ⬜ |

**Labels:** `ws:1`…`ws:7`, `phase:0`…`phase:4`, `type:feature|bug|chore|docs|adr|content`, `priority:high|medium|low`, `blocked`.

---

## 9. Collaboration

- **Branches:** `main` always deployable; short-lived branches like `feat/E-13-domain-search`.
- **Pull requests:** required, one approving review, CI green, linked to an issue.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/).
- **Ownership:** `CODEOWNERS` maps folders to workstream owners.
- **Decisions:** significant choices go into an ADR (`docs/adr/`).
- **Rhythm:** weekly sync; GitHub Project board (Backlog → In progress → Review → Done).
- **Languages:** code, commits and issues in English; site content in FR and EN; both PLAN files kept in sync.

---

## 10. Non-functional requirements

- **Bilingual:** every page in FR and EN, language switcher keeps the current page, `hreflang`.
- **Accessibility:** WCAG 2.1 AA, checked automatically in CI.
- **Performance:** Lighthouse ≥ 90 on key pages; usable on slow mobile connections.
- **Security:** HTTPS only, HSTS, CSP, dependency scanning, 2FA on GitHub, no secrets in the repo.
- **Privacy:** personal data hidden in WHOIS results by default; self-hosted analytics if any.
- **Anti-abuse:** rate limiting and captcha on search and WHOIS.
- **Availability:** ≥ 99.5 % per month; Git mirror on DT infrastructure; deploy script re-run and tested quarterly.

---

## 11. Risks & open questions

| Risk | Mitigation |
|---|---|
| CoCCA timeline and API access unknown | Adapter + mock; agree on the interface early |
| Legal texts slow to write and validate | Start WS6 in Phase 0, name a legal contact |
| Small team, people may leave | ADRs, README, runbooks, code reviews |
| Confidential documents pushed to Git (signed contracts, prices) | `docs/legal/*.pdf` ignored by Git; public templates without prices; purge old copies from Git history |
| Direct pushes to `main` breaking the site | Branch protection, pull requests with green CI |
| Infrastructure provisioning delays | Request it in Phase 0 |
| Translation capacity | FR/EN completeness check in CI |
| WHOIS scraping | Rate limiting, captcha, data minimisation |

**To decide in Phase 0:**

1. ~~Site domain?~~ Decided: **`nic.dj`**, under the **NIC .dj** brand.
2. ~~Second-level zones?~~ Draft registry policy: only `name.dj`; com.dj, org.dj, edu.dj and gouv.dj are reserved as future zones.
3. Are prices published, or set only by registrars?
4. What do search/WHOIS show in production before CoCCA: mock, "coming soon", or a link to registrars?
5. Who approves content?
6. Does Djiboutian data-protection law constrain WHOIS display?
7. Official contacts for registrars, abuse and press?
8. ~~Grace period, transfer delay, abuse and appeal deadlines?~~ Set by the draft registry policy v0.1 (`docs/legal/`); confirm when it is adopted.
9. Is DNSSEC mandatory for registrars?

---

## 12. Glossary

| Term | Meaning |
|---|---|
| ccTLD | Country-code top-level domain (`.dj`, `.sn`, `.fr`) |
| Registry | Organisation managing a TLD and its registered domains (here: Djibouti Telecom) |
| Registrar | Accredited company selling domains to the public |
| Registrant | Holder of a domain name |
| EPP | Protocol registrars use to manage domains at the registry |
| WHOIS / RDAP | Protocols to look up domain registration data (RDAP is the modern JSON one) |
| DNSSEC | Cryptographic signing of DNS data |
| CoCCA | Registry software chosen as the .dj back-end |
| ADR | Architecture Decision Record — short note explaining a technical decision |
