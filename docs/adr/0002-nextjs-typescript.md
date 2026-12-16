# ADR-0002: Next.js + TypeScript + Tailwind CSS

- **Status:** Accepted
- **Date:** 2026-12-16

## Context

The site is mostly content pages (bilingual, SEO-sensitive) plus two dynamic features: domain availability search and WHOIS/RDAP lookup. The team is small and must be able to maintain it long term.

## Decision

- **Next.js** (App Router) with **TypeScript** for everything.
- Pages are pre-rendered at build time; only `/api/search` and `/api/whois` run on the server.
- Languages are handled by a `[locale]` route segment (`/fr`, `/en`), French by default.
- **Tailwind CSS** for styling, with brand colours defined as theme tokens in `src/app/globals.css`.
- **Vitest** for unit tests, **Playwright** + **axe** for end-to-end and accessibility tests (added in Phase 1).

## Consequences

One language and one framework to learn. The server needs Node.js. Framework upgrades must be followed (major Next.js versions roughly yearly).
