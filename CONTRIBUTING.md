# Contributing to Gitora.md

Thank you for your interest in contributing to **Gitora.md**! We welcome contributions from developers of all skill levels.

## Getting Started

1. Fork the repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/gitora-md.git
   cd gitora-md
   ```
3. Install dependencies using `pnpm`:
   ```bash
   pnpm install
   ```

## Development Workflow

Start the local development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Quality Standards & Verification

Before submitting a Pull Request, verify that all quality checks pass cleanly:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

If you modified any user flows, also run end-to-end tests:

```bash
pnpm test:e2e
```

## Pull Request Guidelines

1. Create a descriptive branch name (e.g., `feat/template-minimal`, `fix/preview-overflow`).
2. Ensure commit messages are clear and concise.
3. Reference any relevant issue in your PR description.
4. Ensure all automated quality checks pass.
