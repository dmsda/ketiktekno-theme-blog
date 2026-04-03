# Security Policy

Security matters in this repository because the project includes a public frontend, a CMS, API tokens, and potentially editorial data. If you discover a security issue, please report it privately and do not open a public issue.

## Supported Versions

Security fixes are primarily targeted at:

- the active default branch such as `main`,
- the latest version currently maintained by the project,
- and the documented configuration in this repository.

Experimental branches or outdated forks may not receive security patches.

## How to Report a Vulnerability

Send a private report to:

- `redaksi@ketiktekno.com`

Suggested subject line:

- `[SECURITY] Short summary of the issue`

If possible, include:

- a description of the vulnerability,
- steps to reproduce it,
- the likely impact,
- the files or system areas involved,
- and any mitigation ideas you may already have.

If GitHub Security Advisories are enabled for this repository in the future, maintainers may move vulnerability handling there. Until then, private email is the primary reporting channel.

## What Not to Do

- Do not open a public issue for a security vulnerability.
- Do not attach secrets, tokens, passwords, or sensitive dumps to a PR.
- Do not test exploits against production systems without explicit permission.

## Response Targets

The current operational targets are:

- acknowledge receipt within 3 business days,
- complete initial triage within 14 days,
- and provide status updates if a fix takes longer.

Actual timing may vary depending on severity and maintainer availability.

## Areas Worth Auditing

These areas deserve extra care when reviewing or contributing:

- Strapi credentials and `.env` handling
- the scope of `STRAPI_API_TOKEN`
- CORS and security middleware in [`cms/config/middlewares.ts`](cms/config/middlewares.ts)
- database and SSL configuration in [`cms/config/database.ts`](cms/config/database.ts)
- structured-data or metadata references to assets that do not exist yet
- build artifacts, local cache, and generated files that should not be committed

## Responsible Disclosure

Please give maintainers time to:

- verify the report,
- prepare a patch,
- and communicate mitigation steps safely.

After an issue is fixed, maintainers may choose to publish an advisory, release note, or short security changelog entry.

## Maintainer Notes Before Public Release

- Enable GitHub private vulnerability reporting.
- Make sure `cms/.env` and other secrets are never published.
- Consider using a dedicated security email address so reports do not mix with editorial inbox traffic.
