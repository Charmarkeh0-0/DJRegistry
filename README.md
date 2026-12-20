# .dj Registry Website

Public website of the .dj registry (Djibouti Telecom). See the project plan: [English](PLAN.en.md) · [Français](PLAN.fr.md).

## Getting started

Requirements: **Node.js 24** (see `.nvmrc`) and npm.

```bash
npm install        # first time only
npm run dev        # http://localhost:3000 → redirects to /fr
```

| Command | What it does |
|---|---|
| `npm run lint` | Check code style (ESLint) |
| `npm run typecheck` | Check TypeScript types |
| `npm test` | Run unit tests (Vitest) |
| `npm run build` | Build the production site |

### Try it

The registry is simulated (`REGISTRY_PROVIDER=mock`, see [`.env.example`](.env.example)). Test names:

| Name | Result |
|---|---|
| `example.dj`, `example.com.dj` | Registered (organisation, shown in WHOIS) |
| `boutique.dj` | Registered (private individual, name hidden in WHOIS) |
| `nic.dj`, `whois.dj` | Reserved |
| anything else | Available |

## Editing content

All texts are **placeholders** for now (`placeholder: true` in each file shows a banner on the page).

- Pages: `content/fr/pages/…` and `content/en/pages/…` — the file path is the URL (`policies/naming-charter.md` → `/fr/policies/naming-charter`). Add a new file to create a new page.
- News: `content/{fr,en}/news/<slug>.md`.
- Registrars: `content/data/registrars.json`.
- Interface texts (menus, buttons): `src/i18n/dictionaries/{fr,en}.json`.
- Images and PDFs: `public/images/` and `public/documents/`, lowercase names with hyphens. Only put files there that the site uses: everything in `public/` is publicly downloadable. Drafts and unused images go in `docs/design/drafts/` or `docs/design/archive/`.

Every file must exist in **both** languages with the same name — `npm test` fails otherwise.

The same checks run on every pull request (see [`.github/workflows/ci.yml`](.github/workflows/ci.yml)). Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening one.

## Documentation

- Decisions: [`docs/adr/`](docs/adr/)
- Design (brand, user stories, wireframes): [`docs/design/`](docs/design/)
- Operations: [`docs/runbooks/`](docs/runbooks/)

## Project structure

```
content/
  fr/  en/             Site content in Markdown (pages, policies, FAQ, news)
  data/                Structured data in JSON/YAML (registrars, navigation, settings)
public/                Static files served as-is: anything here can be downloaded by visitors
  images/logos/        Logos (Djibouti Telecom, .dj)
  images/banners/      Page banner photos, one per page (about.jpeg, whois.jpeg…)
  documents/           PDFs offered for download
src/
  app/[locale]/        Public pages, one route tree per language (/fr, /en)
  app/api/search/      Domain availability endpoint
  app/api/whois/       WHOIS/RDAP lookup endpoint
  components/          Reusable UI components (design system)
  lib/registry/        RegistryProvider interface + mock and CoCCA providers
  lib/domain/          Domain name validation
  i18n/                Interface strings (FR/EN)
tests/
  unit/                Unit tests
  e2e/                 End-to-end and accessibility tests
scripts/               Deploy script and other utilities
nginx/                 Nginx configuration for the server
docs/
  adr/                 Architecture Decision Records
  design/              Brand, wireframes, design drafts and archived images (not published)
  legal/               Contracts and legal documents (registry-registrar agreement); not published on the site
  runbooks/            Operational procedures (deploy, rollback, incidents)
.github/
  workflows/           CI (GitHub Actions)
  ISSUE_TEMPLATE/      Issue templates
```

Empty folders contain a `.gitkeep` file so Git tracks them; delete it once the folder has real files.
