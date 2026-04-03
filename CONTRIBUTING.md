# Contributing to KetikTekno

Thank you for your interest in contributing to KetikTekno. This repository contains two connected applications:

- the public Next.js frontend at the repository root,
- and the Strapi CMS inside [`cms/`](cms/).

This document explains how to contribute in a safe, focused, and maintainable way.

## Types of Contributions We Welcome

- Bug fixes
- Performance or accessibility improvements
- Documentation improvements
- Refactors that improve clarity
- Editorial or SEO-oriented features aligned with the product direction
- CMS model updates or frontend-CMS integration improvements

## Core Contribution Principles

- Keep changes focused. Small PRs are easier to review than large mixed-scope changes.
- Do not commit secrets, tokens, `.env` files, build output, or local cache.
- If you change commands, environment variables, folder structure, or setup flow, update the documentation as part of the same contribution.
- Do not move styling concerns into Strapi. Presentation should remain the responsibility of the frontend.
- Be transparent about trade-offs. If something is incomplete or intentionally left as a stub, say so clearly in the PR description.

## Before You Write Code

1. Read [`README.md`](README.md) to understand the project at a high level.
2. Read [`docs/architecture.md`](docs/architecture.md) if your change affects data flow or frontend-CMS integration.
3. If you are changing anything related to Next.js or the App Router, read the relevant guide under `node_modules/next/dist/docs/`.
4. If you are changing schemas or editorial fields, read [`docs/strapi-content-model.md`](docs/strapi-content-model.md).

Important note: this project uses Next.js 16, and local project instructions explicitly warn that APIs, conventions, and project structure may differ from older assumptions. Do not guess framework behavior without checking the bundled docs first.

## Local Setup

### Install dependencies

```bash
npm install
cd cms && npm install
```

### Run the frontend only

The frontend will fall back to local data if the CMS is not running.

```bash
npm run dev
```

### Run the full stack

Terminal 1:

```bash
cd cms
npm run develop
```

Terminal 2:

```bash
npm run dev
```

See [`docs/local-development.md`](docs/local-development.md) for a fuller setup guide.

## Code Standards

### Frontend

- Use TypeScript.
- Follow the existing App Router patterns in [`app/`](app/).
- Keep content fetching and normalization centralized in [`lib/content.ts`](lib/content.ts).
- Reuse metadata and structured-data helpers from [`lib/seo.ts`](lib/seo.ts) and [`lib/content.ts`](lib/content.ts).
- Do not introduce client-side state unless the route or component genuinely needs it.
- Preserve the current editorial UI language and structure unless the task explicitly requires a redesign.

### CMS

- Do not add fields without a clear rendering, SEO, or editorial purpose.
- Preserve the core `article -> category` and `article -> author` relationships.
- If you add fields, document their UI mapping.
- Keep styling out of the content model.

### Documentation

- Public-facing documentation should stay clear and concise.
- Use descriptive file names and place technical/operational documents in [`docs/`](docs/).
- If a feature is not production-ready, document that honestly.

## Verification Before Opening a PR

Choose verification based on the scope of your change.

### For frontend changes

```bash
npm run lint
```

If your change affects runtime behavior, routing, or metadata, also run:

```bash
npm run build
```

### For CMS changes

```bash
cd cms
npm run build
```

### For documentation-only changes

- Make sure commands, paths, and file names are valid.
- Make sure internal links still work.
- Make sure the README still reflects the current state of the repository.

Note: the repository does not yet include a comprehensive automated test suite. If verification gaps remain, call them out explicitly in your PR.

## Pull Request Checklist

Before opening a PR, verify the following:

- [ ] My change is focused on one problem or one clearly related area.
- [ ] I am not including `.env` files, tokens, local cache, or build output.
- [ ] I ran the verification steps relevant to my change.
- [ ] I updated the documentation if workflows, environment variables, scripts, or architecture changed.
- [ ] I documented limitations, follow-ups, or remaining risks where relevant.

## Issues and Discussions

- Use issues for bug reports, feature proposals, or documentation tasks.
- Use a draft PR if the implementation still needs architecture-level feedback.
- Do not report security issues in public issues. Follow the process in [`SECURITY.md`](SECURITY.md).

## Good First Contribution Areas

- Documentation improvements and dead-link cleanup
- Replacing placeholder legal pages
- Integrating the newsletter form, which is currently a stub
- Adding missing brand assets such as `public/logo.png`
- Improving search UX and accessibility
- Cleaning up the repository further for public open-source use
