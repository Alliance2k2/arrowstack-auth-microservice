# Decisions

Keep dashboard Task 1 scope and existing stack. Task 2 stays separate. Preserve working features/data and explain changes; do not add empty scaffolds or distributed services.

- Family revocation: PostgreSQL transaction advisory lock by familyId, shared by refresh/logout/replay. Fixes the reproduced race without a migration. Both operation orderings have deterministic regressions; all future family mutations must take the lock.
- Lifetime: ten-minute access JWTs, seven-day absolute refresh families. Cookie follows persisted expiry. Logout does not instantly revoke issued JWTs.
- Errors: transient server failure must not erase refresh capability. Unrecoverable identity clears UI; outages remain retryable. Safe server diagnostics omit credentials.
- Privilege/configuration: loopback native default; explicit container bind; separate runtime/migration secrets; reject example secrets and insecure production origin/passwordless URL. Native hardening preserved data. Container separation is covered by hosted smoke tests; see current readiness for the candidate status.
- Browser: same visual identity, memory token, in-tab Promise and cross-tab Web Locks, late-result generation guard. Unsupported Web Locks have an explicit conservative logout limitation.
- Verification: typecheck source/tests, run isolated database/browser checks, add CI using the same commands. Hosted CI must verify the exact published candidate. The runtime Docker stage uses `--omit=dev`; optional peers can still retain tooling.
- Dependencies: retain the existing minimatch overrides. Pin cross-spawn 7.1.0 and scope Effect 3.22.1 to @prisma/config to address the December advisories without downgrading Prisma or upgrading to a new major release. All full and production audits remain blocking; see current evidence for observed results.
