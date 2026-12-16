# ADR-0005: Deployment with a script to a DT-owned server

- **Status:** Accepted
- **Date:** 2026-12-16

## Context

The site is hosted on a server owned by Djibouti Telecom. The team wants the simplest possible deployment, with no container tooling.

## Decision

- A script in `scripts/` builds the site, copies it to the server, and restarts the Node.js process. The target server is a parameter.
- **Nginx** on the server handles HTTPS, security headers and rate limiting; its configuration is versioned in `nginx/`.
- GitHub Actions only runs checks (lint, typecheck, tests, build); it does not deploy.
- The script and its procedure are written in Phase 2 (epic E-19) and documented in `docs/runbooks/`.

## Consequences

No extra tooling on the server besides Node.js and Nginx. Deployments are manual and must follow the runbook.
