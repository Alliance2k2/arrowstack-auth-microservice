# Decisions

Keep dashboard Task 1 scope and existing stack. Task 2 stays separate. Preserve working features/data and explain changes; do not add empty scaffolds or distributed services.

- Family revocation: PostgreSQL transaction advisory lock by familyId, shared by refresh/logout/replay. Fixes the reproduced race without a migration. Both operation orderings have deterministic regressions; all future family mutations must take the lock.
- Lifetime: ten-minute access JWTs, seven-day absolute refresh families. Cookie follows persisted expiry. Logout does not instantly revoke issued JWTs.
- Errors: transient server failure must not erase refresh capability. Unrecoverable identity clears UI; outages remain retryable. Safe server diagnostics omit credentials.
- Privilege/configuration: loopback native default; explicit container bind; separate runtime/migration secrets; reject example secrets and insecure production origin/passwordless URL. Native hardening preserved data. Docker separation awaits execution.
- Browser: same visual identity, memory token, in-tab Promise and cross-tab Web Locks, late-result generation guard. Unsupported Web Locks have an explicit conservative logout limitation.
- Verification: typecheck source/tests, run isolated database/browser checks, add CI using the same commands. Hosted CI is unverified until authorized publication. Separate runtime Docker stage avoids dev dependencies.
- Dependencies: fresh audit leaves four moderate ESLint/minimatch development entries. Current published metadata still uses affected minimatch 10. Runtime backend/frontend audit zero. Do not force an unsupported downgrade or incompatible override; existing patched typescript-eslint subtree override is retained.
