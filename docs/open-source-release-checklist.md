# Open Source Release Checklist

Use this checklist before publishing KetikTekno to GitHub as a public open-source repository.

## 1. Legal and Governance

- [ ] Add a `LICENSE` file.
- [ ] Make sure [`README.md`](../README.md) accurately reflects the current state of the project.
- [ ] Make sure [`CONTRIBUTING.md`](../CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md), and [`SECURITY.md`](../SECURITY.md) are final and ready.
- [ ] Define the official maintainer channels for security and community reports.

## 2. Repository Cleanliness

- [ ] Ensure `.next/`, `.npm-cache/`, `cms/node_modules/`, `cms/build/`, `cms/dist/`, and other local artifacts are not committed.
- [ ] Ensure `.env` files are not committed.
- [ ] Check whether large files or transient cache entries are still staged.
- [ ] Make sure `.gitignore` blocks the common local artifacts generated during development.

## 3. Secrets and Configuration

- [ ] Remove API tokens, database passwords, and Strapi secrets from both the working tree and the Git history if needed.
- [ ] Make sure only example files such as `.env.example` are shared publicly.
- [ ] Review `STRAPI_API_TOKEN` permissions and keep them as narrow as possible.
- [ ] Review CORS and security middleware in [`cms/config/middlewares.ts`](../cms/config/middlewares.ts).

## 4. Product Readiness

- [ ] Add `public/logo.png` or update the structured-data helper so it does not reference a missing asset.
- [ ] Decide whether the newsletter form should be connected to a real provider or clearly documented as a stub.
- [ ] Replace the placeholder `privacy` and `terms` pages if the repository is intended for production use.
- [ ] Verify the brand emails and public domain references used in the repository.

## 5. Technical Documentation

- [ ] Confirm that the local setup guide works on a clean machine.
- [ ] Confirm that the deployment guide still matches the intended infrastructure.
- [ ] Confirm that the Strapi content-model documentation matches the actual schema.
- [ ] Add release notes or a changelog entry if the repo is being opened after a long private development phase.

## 6. Technical Validation

- [ ] Run `npm run lint` in the project root.
- [ ] Run `npm run build` in the root if you want to verify the frontend production build.
- [ ] Run `cd cms && npm run build` to confirm the Strapi admin still builds correctly.
- [ ] Smoke-test the homepage, article pages, category archives, author pages, tag archives, sitemap, and robots routes.

## 7. GitHub Project Setup

- [ ] Enable GitHub private vulnerability reporting.
- [ ] Add repository description, website URL, and relevant repository topics.
- [ ] Configure branch protection for the default branch.
- [ ] Decide whether issue templates, pull request templates, or GitHub Discussions should be enabled from day one.

## Current Repository Notes

At the time this document was written, the following items deserve extra attention before a polished public release:

- no license has been selected yet,
- `public/logo.png` is still missing,
- the legal pages are still placeholders,
- and the repository previously contained tracked `.npm-cache` data and a local `cms/.env`, both of which should be kept out of the public release.

Clean up these areas before broader promotion.
