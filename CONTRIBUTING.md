# Contributing

Read the project plan first: [English](PLAN.en.md) · [Français](PLAN.fr.md).

## Workflow

1. Pick or create an **issue**, linked to its epic (`E-xx`) and labelled (see below).
2. Create a short-lived branch from `main`:
   `feat/E-13-domain-search`, `fix/whois-timeout`, `docs/adr-0006`, `content/policies-fr`.
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/):
   `feat: add availability search form`, `fix: …`, `docs: …`, `chore: …`, `test: …`, `content: …`.
4. Run the checks locally before pushing:
   ```bash
   npm run lint && npm run typecheck && npm test && npm run build
   ```
5. Open a **pull request** using the template. It needs **one approving review** (from the CODEOWNER of the files touched) and a **green CI** before merging.
6. Squash-merge into `main`. `main` must always build and pass the tests.

## Rules

- **Languages:** code, commits, issues and PRs in English. Site content in French **and** English — never one without the other.
- **Plans:** `PLAN.en.md` and `PLAN.fr.md` are changed together, in the same PR.
- **Decisions:** any significant technical choice (new dependency, new tool, architecture change) is written as an ADR in [`docs/adr/`](docs/adr/) and reviewed in a PR.
- **Registry access:** pages never call the registry directly; always go through `RegistryProvider` (see [ADR-0004](docs/adr/0004-registry-adapter.md)).
- **Secrets:** never commit passwords, keys or `.env` files.

## Labels

| Group | Labels |
|---|---|
| Workstream | `ws:1` DevOps · `ws:2` Design · `ws:3` Front-end · `ws:4` Content structure · `ws:5` Registry · `ws:6` Content & legal · `ws:7` Security |
| Phase | `phase:0` … `phase:4` |
| Type | `type:feature` · `type:bug` · `type:chore` · `type:docs` · `type:adr` · `type:content` |
| Priority | `priority:high` · `priority:medium` · `priority:low` |
| Status | `blocked` · `good first issue` |

## Branch protection (to configure on GitHub)

Settings → Branches → add a rule for `main`:

- Require a pull request before merging, with 1 approval and review from Code Owners.
- Require the `CI` status check to pass.
- Do not allow force pushes or deletions.

Also require two-factor authentication for every member of the organisation.
