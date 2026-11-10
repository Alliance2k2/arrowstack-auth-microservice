# Final verification - 2026-11-10

Code snapshot: 09434ce; reviewed baseline a05c4b1. Windows, Node 24.20.0, npm 11.19.0, PostgreSQL 18 and headless Microsoft Edge. All destructive tests used the separate password-authenticated arrowstack_final_qa_test database. Development data was not reset.

| Check                                                        | Actual result                                                 |
| ------------------------------------------------------------ | ------------------------------------------------------------- |
| Initial committed migration on empty QA database             | Passed                                                        |
| Backend typecheck (source, tests and configuration)          | Passed                                                        |
| Backend lint / format verification / production build        | Passed                                                        |
| Backend Vitest/Supertest                                     | 27 passed, 0 failed, 0 skipped; three files                   |
| Frontend typecheck/build (includes tests/config)             | Passed                                                        |
| Playwright                                                   | 7 passed, 0 failed; baseline two preserved and five added     |
| Clean tracked-source export, no runtime secrets/node_modules | npm ci and both builds passed; backend lint/typechecks passed |
| Clean-install backend regression suite                       | 27 passed, 0 failed, 0 skipped; 11.87s                        |
| Clean-install browser suite                                  | Seven passed, zero failed; 15.9s                              |
| Compose and workflow YAML                                    | Parsed successfully; not runtime/hosted validation            |
| Backend full dependency audit                                | Four moderate development-tool entries; exit 1                |
| Backend runtime-only audit                                   | Zero findings; exit 0                                         |
| Frontend audit                                               | Zero findings; exit 0                                         |
| Docker                                                       | Blocked: no Docker/Podman runtime                             |
| Hosted CI, HTTPS/proxy deployment, backup/restore            | Unexecuted                                                    |

Backend suite: 21 HTTP/integrity/audit cases, two deterministic concurrent-family cases, four configuration cases. Coverage includes registration/role injection/normalization/duplicates/hash storage, safe login/profile, current ADMIN checks, invalid/expired/wrong-audience JWTs, cookie/hash storage, rotation/replay/expiry, simultaneous refresh, both refresh/logout orderings, ordinary logout, foreign keys and deletion, invalid JSON/404, rate limits that do not block logout, failed-login/denial audit actions, safe database outage and 503 readiness, secret/origin/production-database guards.

Browser suite: original registration/login/reload/profile/logout and admin provisioning/listing; unrecoverable expiry clears UI; network outage/recovery; transient renewal preserves cookie; keyboard order/active navigation/44px targets at 320, 390, 768 and 1440px; two-tab cookie restoration. Browser routes simulate outages/401 for those failure tests; backend outage tests separately exercise safe server behavior. No full accessibility or penetration-test claim is made.

## Commands

Follow README. Set NODE_ENV=test and TEST_DATABASE_URL to a dedicated local database ending in _test; run db:migrate and npm test from backend. Tests refuse other targets and delete test rows. Build backend/frontend, then run node scripts/verify-browser.mjs from root. Set PLAYWRIGHT_CHANNEL=msedge on Windows, or install Chromium. The runner starts/stops separate API/frontend ports 3001/5174 and creates no .env. It uses an explicit temporary Playwright config and shared test database; browser accounts stay only in that disposable database.

The clean source was exported from Git commit 09434ce into ignored .qa-clean, installed from lockfiles and tested without ignored runtime configuration. This verifies fresh source installation, not a public clone/account permission test. Backend runtime dependencies were regenerated explicitly with db:generate before build.

## Problems encountered and corrected

The added outage test initially intercepted a root Prisma delegate while refresh uses a transaction client: one expected-500 assertion failed. It now intercepts the transaction boundary and verifies recovery. Including frontend test/config files exposed missing Node types; they were added explicitly. Windows harness imports initially used raw C: paths; conversion to file URLs fixed them. Vite workers require unsandboxed process execution here (EPERM in the restricted process sandbox). These failures are resolved; final passing counts above do not erase their history. NO_COLOR/FORCE_COLOR warnings are cosmetic.

## Limitations

CI configuration exists, but no remote run is possible without the explicitly forbidden push. Docker has not been built/run. No load, TLS deployment, recovery drill, full browser matrix, measured coverage target, independent penetration test or comprehensive accessibility audit was performed. The moderate advisories are not suppressed: full audit remains nonzero, while runtime audit is clean. See final-engineering-review.md and deployment.md.

Native restricted-role smoke also passed readiness, registration/login/profile, USER denial, logout and rejected renewal. Its disposable account was removed and the original development user count remained one. Negative privilege checks confirmed no superuser, schema CREATE or migration-table UPDATE, and passwordless runtime access was rejected. Migration credentials were absent from the runtime environment.

QA cleanup: the disposable final-QA database and ignored clean-source copy were removed after verification. Development API/frontend and the password-protected local cluster were preserved for normal use.
