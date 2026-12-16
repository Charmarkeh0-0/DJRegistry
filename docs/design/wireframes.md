# Wireframes (low fidelity)

Status: **approved** (2026-12-16). Shows layout and content priority only. Labels are in English; every page exists in French and English.

Contents: [Layout](#1-global-layout) · [Home](#2-home) · [Domain search](#3-domain-search) · [WHOIS](#4-whois--rdap) · [Registrars](#5-registrars) · [Content page](#6-content-page-policies-faq-documentation) · [News](#7-news) · [Contact](#8-contact)

---

## 1. Global layout

**Desktop header and footer**

```
┌────────────────────────────────────────────────────────────────────────┐
│ [LOGO NIC Djibouti]   Get a .dj   Registrars   Policies   Resources   │
│                       News   About                 [WHOIS]   FR | EN   │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│                            (page content)                              │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER (dark blue)                                                     │
│ [Logo white]        The .dj domain    Registrars     Help              │
│ NIC Djibouti        How it works      Directory      FAQ               │
│ address, phone      Policies          Become one     Contact           │
│ email               Statistics        Documentation  Legal notice      │
│                                                                        │
│ © NIC Djibouti — a Djibouti Telecom service   Privacy · Accessibility  │
└────────────────────────────────────────────────────────────────────────┘
```

**Mobile header** (menu opens full screen)

```
┌──────────────────────────────┐
│ [LOGO]           FR|EN  [☰]  │
└──────────────────────────────┘
```

- The language switch keeps the current page (`/fr/registrars` ↔ `/en/registrars`).
- "WHOIS" is a direct button because it is a frequent task.

---

## 2. Home

```
┌────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                 │
├────────────────────────────────────────────────────────────────────────┤
│ HERO (light blue background)                                           │
│                                                                        │
│        Your name on the Djiboutian internet                            │
│        Find your .dj domain name                                       │
│                                                                        │
│        ┌──────────────────────────────────────┬──────┬──────────┐      │
│        │ your-name                            │ .dj ▾│  Search  │      │
│        └──────────────────────────────────────┴──────┴──────────┘      │
│        Already registered? Look it up in the WHOIS →                   │
├────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐       │
│ │ [icon]           │  │ [icon]           │  │ [icon]           │       │
│ │ Get a .dj        │  │ Find a registrar │  │ Rules & policies │       │
│ │ 3 simple steps   │  │ Accredited list  │  │ Charter, disputes│       │
│ │ Learn more →     │  │ See the list →   │  │ Read →           │       │
│ └──────────────────┘  └──────────────────┘  └──────────────────┘       │
├────────────────────────────────────────────────────────────────────────┤
│ WHY .DJ? — 3 short arguments (local identity, trust, official)         │
├────────────────────────────────────────────────────────────────────────┤
│ LATEST NEWS                                                 All news → │
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                   │
│ │ date         │  │ date         │  │ date         │                   │
│ │ Title        │  │ Title        │  │ Title        │                   │
│ │ excerpt…     │  │ excerpt…     │  │ excerpt…     │                   │
│ └──────────────┘  └──────────────┘  └──────────────┘                   │
├────────────────────────────────────────────────────────────────────────┤
│ ARE YOU A COMPANY? Become an accredited registrar →  [Learn more]      │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

On mobile: the search bar stays at full width; the 3 cards and the news stack vertically.

---

## 3. Domain search

URL: `/fr/search?q=name` · `/en/search?q=name` (URLs use the same English path in both languages). The search bar stays at the top of the results.

**Available**

```
┌────────────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────┬──────┬──────────┐             │
│ │ example                              │ .dj ▾│  Search  │             │
│ └──────────────────────────────────────┴──────┴──────────┘             │
├────────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────────────────────────────┐ │
│ │ ✔ example.dj is AVAILABLE                      (green background)  │ │
│ │   Register it with an accredited registrar:                        │ │
│ │   [Choose a registrar]                                             │ │
│ └────────────────────────────────────────────────────────────────────┘ │
│                                                                        │
│ Other options                                                          │
│   example.com.dj        ✔ available                                    │
│   example.org.dj        ✖ taken          WHOIS →                       │
│                                                                        │
│ ⓘ The registry does not sell domains directly. Prices are set by       │
│   registrars.                                                          │
└────────────────────────────────────────────────────────────────────────┘
```

**Taken**

```
│ ┌────────────────────────────────────────────────────────────────────┐ │
│ │ ✖ example.dj is ALREADY REGISTERED                 (red border)    │ │
│ │   [See WHOIS details]   Think it infringes your rights? Disputes → │ │
│ └────────────────────────────────────────────────────────────────────┘ │
│ Suggestions: example-dj.dj ✔   myexample.dj ✔   example.com.dj ✔       │
```

**Invalid or reserved name**

```
│ ⚠ "ex ample!" is not a valid domain name.                              │
│   Allowed: letters a–z, digits, hyphens (not at start/end), 2–63 chars.│
│ ⚠ "gouvernement.dj" is a reserved name. See reserved names →           │
```

States to design: loading, registry unavailable ("The service is temporarily unavailable, try again later"), too many requests (captcha).

---

## 4. WHOIS / RDAP

```
┌────────────────────────────────────────────────────────────────────────┐
│ WHOIS lookup                                                           │
│ Look up public information about a registered .dj domain.              │
│ ┌─────────────────────────────────────────────┬──────────┐             │
│ │ example.dj                                  │  Lookup  │             │
│ └─────────────────────────────────────────────┴──────────┘             │
│ [ captcha ]                                                            │
├────────────────────────────────────────────────────────────────────────┤
│ example.dj                                                             │
│ ┌──────────────────────┬─────────────────────────────────────────────┐ │
│ │ Status               │ Active                                      │ │
│ │ Registered on        │ 2021-03-14                                  │ │
│ │ Expires on           │ 2027-03-14                                  │ │
│ │ Registrar            │ Registrar name  (link to directory)         │ │
│ │ Holder               │ Hidden — private individual  ⓘ              │ │
│ │ Name servers         │ ns1.example.dj, ns2.example.dj              │ │
│ │ DNSSEC               │ Signed                                      │ │
│ └──────────────────────┴─────────────────────────────────────────────┘ │
│ ⓘ Personal data is hidden under our data protection policy.            │
│   Need to contact the holder? Use the registrar → / Legal request →    │
│                                                                        │
│ [Show raw RDAP data ▾]                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

Not registered → "example.dj is not registered. [Check availability]".

---

## 5. Registrars

**Directory**

```
┌────────────────────────────────────────────────────────────────────────┐
│ Accredited registrars                                                  │
│ These companies are authorised to sell .dj domains.                    │
│                                                                        │
│ Filter: [Country ▾] [Services ▾]  Search: [__________]   12 registrars │
├────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────┐  ┌──────────────────────────────┐     │
│ │ [logo]  Registrar A          │  │ [logo]  Registrar B          │     │
│ │ Djibouti                     │  │ France                       │     │
│ │ Hosting · Email · DNSSEC     │  │ Hosting · SSL                │     │
│ │ Languages: FR, AR            │  │ Languages: FR, EN            │     │
│ │ [Visit website ↗]  contact   │  │ [Visit website ↗]  contact   │     │
│ └──────────────────────────────┘  └──────────────────────────────┘     │
│ (order: alphabetical or random — never ranked by the registry)         │
├────────────────────────────────────────────────────────────────────────┤
│ Want to become a registrar? [See the accreditation process]            │
└────────────────────────────────────────────────────────────────────────┘
```

**Become a registrar:** content page (see §6) with numbered steps (1. Requirements → 2. Documents → 3. Application → 4. Technical tests → 5. Contract & accreditation), a downloads box, and a contact button.

---

## 6. Content page (policies, FAQ, documentation)

```
┌────────────────────────────────────────────────────────────────────────┐
│ Home › Policies › Naming charter                                       │
├──────────────────┬─────────────────────────────────────────────────────┤
│ IN THIS SECTION  │ Naming charter                                      │
│ Naming charter ● │ Version 1.0 — effective 2027-01-01                  │
│ Registration     │ [⬇ Download PDF]                                    │
│ Reserved names   │                                                     │
│ Disputes         │ ON THIS PAGE: 1. Scope · 2. Eligibility · 3. …      │
│ Data protection  │                                                     │
│ Terms            │ 1. Scope                                            │
│                  │ Lorem ipsum…                                        │
│                  │                                                     │
│                  │ Last updated: 2026-12-01                            │
└──────────────────┴─────────────────────────────────────────────────────┘
```

On mobile: the side menu becomes a "In this section ▾" dropdown above the title.
**FAQ:** same layout, questions as expandable items grouped by theme, with a search field.

---

## 7. News

```
List                                         Article
┌───────────────────────────────────┐        ┌───────────────────────────────┐
│ News                              │        │ Home › News                   │
│ [All] [Registry] [Registrars]     │        │ Category · 2026-12-10         │
│       [Events]                    │        │ Title of the article          │
│ ┌───────┬───────────────────────┐ │        │ [image]                       │
│ │ image │ Category · date       │ │        │ Text…                         │
│ │       │ Title                 │ │        │                               │
│ │       │ Excerpt…              │ │        │ ← Back to news                │
│ └───────┴───────────────────────┘ │        └───────────────────────────────┘
│ (10 per page)  ‹ 1 2 3 ›   [RSS]  │
└───────────────────────────────────┘
```

---

## 8. Contact

```
┌────────────────────────────────────────────────────────────────────────┐
│ Contact us                                                             │
├───────────────────────────────────────┬────────────────────────────────┤
│ Subject [General ▾]                   │ NIC Djibouti                   │
│   (General · Registrar · Abuse ·      │ Address                        │
│    Press · Legal)                     │ Phone · Email                  │
│ Name    [_____________]               │ Opening hours                  │
│ Email   [_____________]               │                                │
│ Message [_____________]               │ Looking for a domain?          │
│         [_____________]               │ Contact a registrar →          │
│ [captcha]            [Send]           │                                │
└───────────────────────────────────────┴────────────────────────────────┘
```

The form sends an email to the address matching the subject; nothing is stored.
