# Security and limitations

Verified controls: Argon2id, strict validation, normalized unique email, server-enforced current USER/ADMIN roles, constrained HS256 signature/issuer/audience/expiry, memory-only browser JWT, hashed random refresh credentials, absolute family expiry, serialized refresh/logout/replay revocation, HttpOnly SameSite=Strict cookies (Secure in production), trusted origin/custom-header checks, bounded JSON, Helmet, login/register limits, safe errors, credential-free success/failure/denial audit events, and secret-placeholder guards.

The reproduced logout/refresh race is fixed with a transaction advisory lock shared by every family mutation. Temporary database failure no longer clears valid cookies. Browser outages remain retryable; unrecoverable expiry clears account state. Header/origin checks mitigate browser CSRF, not arbitrary CLI impersonation. CORS permits one configured origin. Swagger retains Helmet's global CSP.

Native local PostgreSQL now uses SCRAM passwords and a non-superuser runtime role restricted to application tables. Migration credentials are in a separate ignored .env.migration, explicitly loaded by the CLI only. Data and recovery configuration were preserved. Compose supplies analogous separation; earlier hosted smoke tests passed. Current candidate verification is tracked in the [readiness report](submission-readiness.md).

Remaining limits:

- Access JWTs can remain valid ten minutes after logout. Immediate denylisting/key rotation is not implemented.
- Duplicate-registration 409 reveals account existence; login messages remain generic with dummy verification for unknown accounts.
- Web Locks coordinate modern tabs; unsupported browsers fall back to in-tab coordination and can conservatively lose a session after concurrent refreshes.
- Limits are in-memory/per-IP; local Nginx clients share a proxy IP. A production shared limiter/trusted proxy configuration is not verified.
- Password recovery, email verification, MFA, account editing, retention automation and independent penetration testing are not provided.
- React escapes rendered strings, but runtime JSON schema validation and a full XSS/accessibility audit remain future work.
- Dependency results are time-sensitive. The December review addresses cross-spawn and Effect advisories with targeted overrides; consult [current audit evidence](evidence/20261201/README.md) rather than older vulnerability counts. Prisma tooling can remain in the production dependency graph through an optional peer dependency.
- Current Docker verification requires the post-publication hosted job; earlier runs passed. Production HTTPS/proxy deployment, backup/restore and load testing remain unverified. Native loopback is default; container binding is explicitly configured. Production-origin and password guards do not replace infrastructure review.

References: [OWASP sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249), [PostgreSQL locks](https://www.postgresql.org/docs/current/explicit-locking.html).
