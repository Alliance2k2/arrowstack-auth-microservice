# Final engineering review - Task 1

## 1. Executive summary

Task 1's native application and covered security flows are verified after targeted fixes. The reproduced logout/refresh race is fixed, the local runtime database role is restricted/password-authenticated, and browser expiry/outage handling is improved. This is a local demonstration candidate with explicit remaining delivery/production limits, not an unconditional production-readiness certification.

## 2. Repository and commits

Baseline reviewed: a05c4b1. Branch: review/task1-final-qa. Independent review saved in 1e653df; backend hardening in cbbf854; browser/reproducibility/contracts/operation changes in 09434ce. Absolute-deadline assertions and audit visibility follow in 8a5c1fa. Final documentation follows on the same branch. No merge, force-push, GitHub push, PR, public deployment or LinkedIn publication was performed.

## 3. Implemented features

USER registration, Argon2id login, protected profile, current USER/ADMIN authorization, development admin provisioning, JWT validation, absolute refresh expiry, rotation/replay/logout, safe activity records, validation/origin/headers/rate limits, readiness, React overview/profile/admin with responsive forms and loading/errors, OpenAPI, migration, API/browser tests and deployment recipes. Task 2 is not started.

## 4. Prioritized findings and evidence

| Severity                   | Baseline finding/evidence                                                                    | Correction and verification                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| High                       | Replacement refresh credential survived overlapping logout; controlled database-lock probe   | Shared transaction family lock; two deterministic ordering regressions pass                                       |
| High before non-local data | Local trust authentication and superuser runtime                                             | SCRAM, separate runtime/migrator credentials, no runtime superuser/schema/migration-table rights; data preserved  |
| Medium                     | Public example JWT secret passed length-only guard; native bind broad                        | Placeholder/repetition/production guards and loopback default; configuration tests                                |
| Medium                     | Transient failure cleared cookies; initial network errors swallowed; stale account UI on 401 | Cookie cleared only for invalid session, typed errors, expiry event, retryable outage UI; API/browser regressions |
| Medium                     | Separate tabs could consume one refresh cookie concurrently                                  | Web Locks plus in-tab Promise; two-tab browser test                                                               |
| Medium                     | Login limiter also blocked logout; failed login/denial audits absent                         | Login/register scope, safe audit actions, regression assertions                                                   |
| Medium                     | Success API contracts incomplete; cookie outlived absolute family                            | Response schemas/headers, stored deadline; source/build/browser verification                                      |
| Delivery                   | Tests not typechecked, missing CI/clean-install evidence, stale docs                         | Expanded checks, isolated harness, CI config, clean install verification and updated docs                         |
| Moderate advisory          | Four ESLint/minimatch dev dependency entries                                                 | Still present; no safe published compatible upgrade applied; runtime/frontend audit zero                          |

## 5. Bugs fixed

Refresh/logout/replay now share a transaction advisory lock. The old token-row update alone did not serialize family revocation. PostgreSQL READ COMMITTED statements after the shared lock see preceding committed replacements. No schema/data migration was needed. Cookie expiry matches the family deadline. Temporary database errors preserve cookies; readiness reports safe 503. Client expiry/outages are distinct, cross-tab refresh is coordinated where supported, and stale post-logout renewal results are ignored. Pagination has a stable tie-breaker.

## 6. Security findings

Preserved Argon2id, strict validation, HS256 algorithm/issuer/audience/expiry checks, current database roles, hashed refresh storage, HttpOnly/Strict/Secure-production cookie controls, exact-origin/custom-header CSRF defense, bounded JSON, Helmet and safe output. Added secret guards, least privilege and sanitized failure/denial auditing. No raw credentials are logged.

Remaining tradeoffs: issued JWTs may work ten minutes after logout; duplicate registration reveals existence; limits are per-process/IP and local proxy users share an IP; unsupported Web Locks can cause conservative family logout; runtime JSON validation, MFA, password recovery, email verification, retention and key rotation remain future work. No independent penetration test was performed. See security.md for references and scope.

## 7. Tests executed

27 backend tests passed (zero failed/skipped), seven browser tests passed, backend source/test typechecks, lint/format/build and frontend source/test/config build passed. A separate clean Git-source export passed npm ci, client generation, typechecks/lint/build and all 27 backend tests. Detailed test cases and corrected intermediate failures are in testing.md. The clean-copy browser suite also passed all seven scenarios (15.9s). A restricted-role native smoke passed, its disposable account was removed, and the original development user remained intact.

## 8. Dependency audit

Fresh full backend audit reports four moderate entries through ESLint/config-array/js/minimatch. Runtime-only backend audit and frontend audit report zero. Published lint metadata still depends on affected minimatch 10; no blind forced major downgrade/override was introduced. Existing patched typescript-eslint override is retained. Recheck the upstream advisory before submission; do not run lint with attacker-controlled glob input. Full audit remains visibly nonzero.

## 9. Database verification

Initial migration applied on a new disposable QA database. Real tests verify uniqueness, default role, foreign keys, cascade session deletion/anonymized audit history, transactional records and concurrent token mutation. Native development account count remained one across local credential/privilege hardening. No development reset/delete occurred. Local runtime uses SCRAM and application-table CRUD without superuser/schema/migration metadata rights; the separate migration file is ignored and only loaded for CLI operations.

## 10. Frontend verification

Original user/admin browser scenarios remain passing. Added session expiry, initial/subsequent outage recovery, temporary refresh failure, shared-cookie tabs, keyboard tab order, active navigation, 44px targets and no horizontal overflow at 320/390/768/1440px. Existing visual identity preserved. Generic response typing is not runtime schema validation; broad accessibility/browser-matrix audits remain unexecuted.

## 11. Docker verification

Docker/Podman absent. Recipes were inspected and YAML parsed, not executed. API now has separate build/migration/runtime stages; Compose separates bootstrap/migration/runtime roles and publishes only a loopback frontend. Exact build/readiness/registration/login/log/shutdown validation commands are in deployment.md. A clean native build is not evidence of a working container. Existing volumes require deliberate role/password management, never deletion as a shortcut.

## 12. Remaining limitations

Docker and hosted CI are unverified. No HTTPS production/proxy, load, backup/restore or penetration-test evidence. Four moderate dev-only dependency entries remain. Owner recording, own-word explanation, dashboard/reviewer access and final review-branch publication are pending. Password recovery/email verification/MFA and Task 2 are not claimed complete. Application remains a small flat API and state-based React UI; unnecessary rewrites were avoided.

## 13. Submission-readiness assessment

Completed and verified: core native Task 1 flows, race fix, data integrity, security boundaries covered by tests, responsive integration, source/test checks and clean installation/build. Implemented but unverified: containers and CI. Blocked by environment: Docker execution and hosted run without push authorization. Owner-pending: review, recording, access and official submission. Suitable for a transparent local demonstration; final submission checklist still has explicit open items. Not production-certified.

## 14. Final recommendations

1. Run the documented Docker checklist on a Docker-enabled machine and review real logs/cookie behavior.
2. Review the local branch and authorize publication only when ready; execute hosted CI, retain evidence, and revisit compatible lint patches.
3. Perform the demonstration in your own words, record real outcomes without secrets, confirm reviewer access, and submit Task 1 while keeping Task 2 separate.
