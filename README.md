# .dj Registry Website

Public website of the .dj registry (Djibouti Telecom). See the project plan: [English](PLAN.en.md) · [Français](PLAN.fr.md).

> The application is not set up yet. Setup instructions will be added with the app skeleton (epic E-08).

## Project structure

```
content/
  fr/  en/             Site content in Markdown (pages, policies, FAQ, news)
  data/                Structured data in JSON/YAML (registrars, navigation, settings)
public/                Static files served as-is (images, PDFs, downloads)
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
  runbooks/            Operational procedures (deploy, rollback, incidents)
.github/
  workflows/           CI (GitHub Actions)
  ISSUE_TEMPLATE/      Issue templates
```

Empty folders contain a `.gitkeep` file so Git tracks them; delete it once the folder has real files.
