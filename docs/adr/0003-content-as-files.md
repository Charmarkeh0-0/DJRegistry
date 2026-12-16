# ADR-0003: Content stored as files in the repository

- **Status:** Accepted
- **Date:** 2026-12-16

## Context

Site content (pages, policies, FAQ, news, registrar list) changes slowly and must be reviewed before publication.

## Decision

- Text content is written in **Markdown** in `content/fr/` and `content/en/`, with the same file names in both folders.
- Structured data (registrars, navigation, settings) is stored as **JSON/YAML** in `content/data/`.
- Content changes go through pull requests like code. CI checks that every page exists in both languages.

## Consequences

Every change is versioned and reviewed, with easy rollback. Content updates require someone able to edit files on GitHub (the web editor is enough) and a redeploy.
