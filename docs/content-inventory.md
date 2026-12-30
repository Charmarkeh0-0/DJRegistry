# Content inventory (E-07)

Status of every text, data file and document on the site. Last checked: 2026-12-27.

Each page exists twice, in `content/fr/` and `content/en/`; paths below are relative to those folders. A page's frontmatter keeps `placeholder: true` until its text has been validated (E-25); then set it to `false`. The site no longer shows a "provisional text" notice (removed 2026-12-20), so this field and this inventory are the only record of what is still provisional.

**Status:** 🔴 placeholder only (lorem ipsum or empty answers), to write from scratch · 🟠 drafted, needs facts confirmed and legal review · 🟢 written.

## 1. Pages to write from scratch 🔴

| Page | File | Source / owner | Notes |
|---|---|---|---|
| Legal notice | `pages/legal-notice.md` | Legal | Publisher, host, director of publication |
| Privacy | `pages/privacy.md` | Legal | Cookies, analytics, contact form data |
| Accessibility | `pages/accessibility.md` | WS7 + Legal | Write after the accessibility audit (E-20/E-21) |
| News (×3) | `news/website-launch.md`, `news/registrar-accreditation.md`, `news/dns-workshop.md` | Communication | Replace with real articles, or delete before go-live |

## 2. Drafted pages, facts to confirm 🟠

| Page | File | To confirm |
|---|---|---|
| Contact | `content/data/contact.json` (+ `pages/contact.md`) | Address (Boulevard Georges Pompidou, BP 2105) and the three phone numbers are real; hours (Sunday–Thursday, 8:00–17:00) and nic@djibouti.dj to confirm. Shown in the footer and on the contact page |
| Governance | `pages/governance.md` | Legal framework and delegation. Organisation: run by the Service Hébergement et Gestion DNS (Division Systèmes, Sécurité et Hébergement, DGS) |
| FAQ | `pages/resources/faq.md` | 15 answers written from the rest of the site; aligned with the draft registry policy (3–63 characters, 1–5 years, name.dj only); WHOIS privacy and DNSSEC still to confirm. Each question is a `<details class="faq-item">` block: copy one to add a question |
| Partners | `pages/partners.md` | Role of ANSIE; whether the digital ministry is a partner |
| .dj extensions | `pages/domains/extensions.md` | Only name.dj, per the draft policy; second-level codes reserved. Update if the registry opens zones (also `src/lib/domain/zones.ts`) |
| Policies (×6): naming charter, registration rules & reserved names, accreditation, acceptable use, abuse, dispute resolution | `pages/policies/*.md` | Summaries of the draft registry policy v0.1 (and Annex 3 of the agreement). Update them whenever the policy changes; the PDF prevails. Open points: dispute body and ARMD "[to confirm]", DNSSEC start date, full reserved-names list |
| Renewal & transfer | `pages/domains/renewal-transfer.md` | Timings and 1–5 year term follow the draft policy |
| Become a registrar | `src/app/[locale]/registrars/become-a-registrar/page.tsx` | Texts by Kadir, written in the page code (not in the Markdown file, which only gives the title). Shows the contract prices (45 / 40 USD per year) and payment terms: confirm they may be public. DNSSEC mandatory or optional |
| About | `pages/about.md` + `pages.about.director` in the dictionaries | Texts by Kadir (mission, vision, values) and the Director General's message: to validate by communication |
| DNS & DNSSEC | `pages/resources/dns-dnssec.md` | Name server requirements, supported DNSSEC algorithms, .dj trust anchor details |
| Downloads | `pages/resources/downloads.md` | Three cards (policy, agreement, application form), FR and EN PDFs. Update version, date, page counts and sizes when a PDF changes |

## 3. Written 🟢

| Page | File | Notes |
|---|---|---|
| Documentation | `pages/resources/documentation.md` | Written by Kadir; to proofread with the rest (E-25) |
| Glossary | `pages/resources/glossary.md` | Same |
| Get a .dj | `pages/get-a-domain.md` | Texts are in the dictionaries (`pages.getDomain`); the Markdown file only holds the title. Any text added to it shows in a section at the bottom of the page |

## 4. Documents and data

| Item | Where | Status |
|---|---|---|
| Registrar list | `content/data/registrars.json` | 🔴 three fictitious registrars; replace with the accredited ones |
| Registry policy, registry-registrar agreement, accreditation form (FR + EN) | `public/downloads/` (copies of `docs/legal/`) | 🟠 working drafts v0.1. Before go-live: remove Annex E of the policy ("to delete in the published version"), fill the "[to confirm]" items and the form's "[adresse à créer]" |
| Technical connection guide | `public/downloads/` | 🔴 not written |
| Interface texts (home hero, About blurb, cards, footer slogan) | `src/i18n/dictionaries/{fr,en}.json` | 🟠 written by the dev team; to validate by communication |
| Registrar intro "Liste provisoire" | `src/i18n/dictionaries/fr.json` → `registrars.intro` | 🟠 remove "provisional" once the real list is in |
| Logo in SVG | `public/images/logos/` | 🔴 only PNG files exist (E-10) |

## 5. Decisions needed before writing

These block several pages (see PLAN §11):

1. ~~Second-level zones~~ → decided by the draft policy: name.dj only.
2. Published prices or not → get-a-domain, FAQ, become a registrar.
3. WHOIS display under Djiboutian data-protection law → data protection, privacy, WHOIS page.
4. Who validates content → all pages (E-25).
5. Official contacts (registrars, abuse, press) → contact, abuse, footer.
