# Content inventory (E-07)

Status of every text, data file and document on the site. Last checked: 2026-12-27.

Each page exists twice, in `content/fr/` and `content/en/`; paths below are relative to those folders. A page's frontmatter keeps `placeholder: true` until its text has been validated (E-25); then set it to `false`. The site no longer shows a "provisional text" notice (removed 2026-12-20), so this field and this inventory are the only record of what is still provisional.

**Status:** 🔴 placeholder only (lorem ipsum or empty answers), to write from scratch · 🟠 drafted, needs facts confirmed and legal review · 🟢 written.

## 1. Pages to write from scratch 🔴

| Page | File | Source / owner | Notes |
|---|---|---|---|
| Naming charter | `pages/policies/naming-charter.md` | Legal | Main policy; other pages refer to it |
| Registration rules & reserved names | `pages/policies/registration-rules.md` | Legal | List of reserved names |
| Dispute resolution | `pages/policies/dispute-resolution.md` | Legal | Procedure, who decides, deadlines |
| Data protection | `pages/policies/data-protection.md` | Legal | Depends on open question 6 (WHOIS and Djiboutian law) |
| Terms | `pages/policies/terms.md` | Legal | |
| Legal notice | `pages/legal-notice.md` | Legal | Publisher, host, director of publication |
| Privacy | `pages/privacy.md` | Legal | Cookies, analytics, contact form data |
| Accessibility | `pages/accessibility.md` | WS7 + Legal | Write after the accessibility audit (E-20/E-21) |
| News (×3) | `news/website-launch.md`, `news/registrar-accreditation.md`, `news/dns-workshop.md` | Communication | Replace with real articles, or delete before go-live |

## 2. Drafted pages, facts to confirm 🟠

| Page | File | To confirm |
|---|---|---|
| Contact | `content/data/contact.json` (+ `pages/contact.md`) | Address (Boulevard Georges Pompidou, BP 2105) and the three phone numbers are real; hours (Sunday–Thursday, 8:00–17:00) and nic@djibouti.dj to confirm. Shown in the footer and on the contact page |
| Governance | `pages/governance.md` | Legal framework and delegation. Organisation: run by the Service Hébergement et Gestion DNS (Division Systèmes, Sécurité et Hébergement, DGS) |
| FAQ | `pages/resources/faq.md` | 15 answers written from the rest of the site; they repeat facts still to confirm (1–3 year registration, WHOIS privacy, DNSSEC). Each question is a `<details class="faq-item">` block: copy one to add a question |
| Partners | `pages/partners.md` | Role of ANSIE; whether the digital ministry is a partner |
| .dj extensions | `pages/domains/extensions.md` | List of second-level zones and who can register them (open question 2); IDN support |
| Renewal & transfer | `pages/domains/renewal-transfer.md` | Grace period length, transfer delay |
| Abuse | `pages/policies/abuse.md` | abuse@ address, acknowledgement delay, appeal deadlines (10/15 working days) |
| Acceptable use | `pages/policies/acceptable-use.md` | Derived from the registry-registrar agreement; legal review |
| Become a registrar | `src/app/[locale]/registrars/become-a-registrar/page.tsx` | Texts by Kadir, written in the page code (not in the Markdown file, which only gives the title). Shows the contract prices (35 / 30 USD per year) and payment terms: confirm they may be public. DNSSEC mandatory or optional |
| About | `pages/about.md` + `pages.about.director` in the dictionaries | Texts by Kadir (mission, vision, values) and the Director General's message: to validate by communication |
| DNS & DNSSEC | `pages/resources/dns-dnssec.md` | Name server requirements, supported DNSSEC algorithms, .dj trust anchor details |
| Downloads | `pages/resources/downloads.md` | Depends on the documents in §4 |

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
| Policy PDFs (7) | `public/downloads/` (to create) | 🔴 one PDF per policy page, once validated |
| Registrar pack: accreditation application, registry-registrar agreement, technical connection guide | `public/downloads/` | 🔴 the public agreement must be a template **without** prices or a registrar's name (the signed PDFs in `docs/legal/` stay private) |
| Registrant forms: change of registrant, complaint form, "Get a .dj" guide | `public/downloads/` | 🔴 |
| Interface texts (home hero, About blurb, cards, footer slogan) | `src/i18n/dictionaries/{fr,en}.json` | 🟠 written by the dev team; to validate by communication |
| Registrar intro "Liste provisoire" | `src/i18n/dictionaries/fr.json` → `registrars.intro` | 🟠 remove "provisional" once the real list is in |
| Logo in SVG | `public/images/logos/` | 🔴 only PNG files exist (E-10) |

## 5. Decisions needed before writing

These block several pages (see PLAN §11):

1. Second-level zones and eligibility → extensions, registration rules, naming charter.
2. Published prices or not → get-a-domain, FAQ, become a registrar.
3. WHOIS display under Djiboutian data-protection law → data protection, privacy, WHOIS page.
4. Who validates content → all pages (E-25).
5. Official contacts (registrars, abuse, press) → contact, abuse, footer.
