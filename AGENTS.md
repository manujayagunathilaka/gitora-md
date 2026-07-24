# Gitora.md Agent Instructions

Gitora.md is an open-source GitHub Profile README generator.

Before modifying this repository, read the following files:

- `.agents/rules/project-context.md`
- `.agents/rules/architecture.md`
- `.agents/rules/coding-standards.md`
- `.agents/rules/ui-accessibility.md`
- `.agents/rules/markdown-generation.md`
- `.agents/rules/testing-quality.md`
- `docs/PRODUCT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/TEMPLATE_SPEC.md`
- `docs/UI_SPEC.md`
- `docs/ROADMAP.md`

## Core Principles

- Keep the MVP frontend-only.
- Do not add authentication, a database, paid APIs, or AI-generated content unless explicitly requested.
- Keep user profile data in the browser.
- Generated Markdown must be compatible with GitHub.
- Empty values must never produce empty README sections.
- Prefer simple, maintainable solutions over unnecessary abstractions.
- Every meaningful feature must include appropriate tests.
- Do not mark work complete while linting, type checking, tests, or builds fail.

Use the relevant skill or workflow from `.agents/` when one exists.
