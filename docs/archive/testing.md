> Historical record. Results below apply only to the stated date and commit. See [current submission readiness](../submission-readiness.md) and [verification instructions](../testing.md).

> Historical context: use [2026-11-19 readiness](submission-readiness-20261119.md), [testing](testing-20261119.md) and [requirements comparison](requirements-comparison-20261119.md) for current status.

# Verification evidence - 2026-11-13

Reviewed local commit: 8e953f35cd1e6615e7f403c3f1dc094a971b1086. Fetched public GitHub main: a05c4b1143281bab8667a5db3792bd1893805ad8. Current code fixes: 12196af731263cee66cb8b86afd51da7a01ea05e, review/task1-readiness-20261113. Prior Nov 10 checks remain historical Git evidence, not claimed fresh clean installs today.

Environment: Windows, Node 24.20.0, npm 11.19.0, PostgreSQL 18, installed Edge. A new arrowstack_readiness_20261113_test database was created; no existing development database was reset. The local cluster required startup/recovery after being stopped; no repair/reset was attempted. Destructive suites target only the new local _test database.

## Current checks actually executed

| Check                                                         | Outcome                                                                                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Prisma client generation                                      | Passed                                                                                           |
| Committed initial migration on empty review database          | Passed                                                                                           |
| Backend typecheck (source/tests), build, ESLint, Prettier     | Passed                                                                                           |
| Backend Vitest/Supertest                                      | 27 passed, 0 failed/skipped; three files, final committed-code rerun 11.61s (initial run 42.16s) |
| Frontend explicit typecheck, production build, lint, Prettier | Passed                                                                                           |
| New Node runner collision regression, final run               | 1 passed, 0 failed/cancelled/skipped; 2.54s                                                      |
| Playwright normal run in Edge                                 | 7 passed, 0 failed; 41.2s                                                                        |
| Shared runner/workflow formatting                             | Passed                                                                                           |
| Compose/workflow YAML                                         | Parsed; no runtime/hosted claim                                                                  |
| Full backend audit                                            | Four moderate dev-tool entries, zero high/critical; exit 1                                       |
| Backend runtime-only audit                                    | Zero findings; exit 0                                                                            |
| Frontend audit                                                | Zero findings; exit 0                                                                            |
| Scoped source/history secret scan                             | No matches: 109 reachable Git blobs, 67 current files before review commit                       |
| Docker/Podman                                                 | Neither command nor standard Windows executable path available                                   |

27 API tests cover registration, normalization, role injection, password/token hashing, JWT invalid/expired/audience checks, profile/ADMIN permission, rotation/replay/expiry, two refresh/logout orderings, concurrent refresh, safe outages/readiness, audit actions, constraints/deletion, JSON errors and rate limits. Seven browser scenarios preserve original user/admin flows and verify expiry, offline/retry, transient refresh failure, keyboard/active navigation/44px targets at 320/390/768/1440px, and two-tab restoration.

The extra runner test starts an unrelated healthy service on port 3001 and requires a nonzero exit, zero mutations and no browser-suite start. The API now sends an IPC acknowledgement only on its actual listening event. HTTP readiness from a service that happens to own that port is insufficient.

## Failures encountered, not hidden

The first new collision regression failed: Express 5 invokes its provided listen callback on error, so the initial acknowledgement falsely reported startup success. That unsafe run attempted all seven browser launches; each failed before application execution because bundled Chromium was not installed. A subsequent collision attempt was cancelled at its 20-second test timeout while build/process startup was slow. The callback assumption was fixed using server.once('listening'), the completed build was confirmed, and the regression timeout was raised to 60 seconds. Its final run passed in 2.54 seconds. The normal browser suite then explicitly used installed Edge and passed all seven scenarios. These intermediate failures are not presented as passing application checks.

## Reproduction

Install both applications: frontend quality commands intentionally reuse the backend's supported ESLint/parser and Prettier. From backend set NODE_ENV=test and TEST_DATABASE_URL to a new local _test database, run db:generate, db:migrate, typecheck, build, lint, format:check and npm test. Then run npm run test:runner (requires the build and QA URL). From frontend run typecheck/build/lint/format:check. From root run scripts/verify-browser.mjs with the same QA URL and PLAYWRIGHT_CHANNEL=msedge, or install Chromium explicitly. The runner owns API/frontend on 3001/5174 and refuses an unrelated listener.

Existing installed dependencies were used today; no fresh npm ci/clean checkout was rerun. That was verified on Nov 10 and is labeled historical. API/browser tests use a real disposable database; browser routes simulate some network/401/500 cases. No full accessibility audit, independent penetration test, coverage percentage, load, backup/restore or production HTTPS test is claimed.

The history scan checked known local JWT/database secrets, private-key/GitHub-token patterns and tracked/excluded paths. Static disposable CI credentials are test fixtures, not live secrets. This bounded scan does not prove absence of every possible credential type. No PDFs, runtime .env, local database, node_modules, dist or traces are being committed.

Review cleanup: the newly created arrowstack_readiness_20261113_test database was dropped after the checks. Development data was not reset. The local PostgreSQL cluster remains running for normal development. Reproduction requires creating a new disposable database.
