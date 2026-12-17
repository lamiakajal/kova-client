# Contributing to kova-client

Thanks for your interest in Kova. This guide describes how changes are made to the web app.

## Getting started

```bash
git clone https://github.com/lamiakajal/kova-client.git
cd kova-client
npm install
cp .env.example .env.local   # fill in your own values
npm run dev
```

Node.js 20 or newer is required.

## Workflow

1. Create a branch from `main` using a descriptive prefix: `feat/`, `fix/`, `refactor/`, `docs/`, `chore/` or `ci/`.
2. Make small, focused commits.
3. Run the checks below before pushing.
4. Open a pull request using the template and keep it focused on one concern.

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

## Commit messages

This project follows [Conventional Commits](https://www.conventionalcommits.org):

```
feat(navbar): add responsive mobile menu
fix(checkout): keep shipping form values on error
docs(readme): add setup instructions
```

## Code style

- TypeScript in strict mode; avoid `any`.
- Reuse the design tokens and shared UI components instead of one-off styles.
- Every interface must work in both light and dark mode and across mobile, tablet and desktop widths.
- Keep secrets out of client code; only `NEXT_PUBLIC_` variables are exposed to the browser.
