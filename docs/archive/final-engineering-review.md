> Historical record. Results below apply only to the stated date and commit. See [current submission readiness](../submission-readiness.md) and [verification instructions](../testing.md).

# Final engineering review ? 2026-11-13

## Decision and scope

The local Task 1 candidate passes the reproduced native checks and is suitable for a transparent demonstration. The linked public GitHub main is **not yet the reviewed submission candidate**: it lacks the local hardening and readiness commits. Docker and hosted CI remain unverified. Final recording, owner explanation, publication approval and dashboard submission are outstanding. Task 2 and its post are separate deliverables.

Reviewed local baseline: `8e953f35cd1e6615e7f403c3f1dc094a971b1086`. Fetched public remote main: `a05c4b1143281bab8667a5db3792bd1893805ad8`. Verified application/tooling fixes: `12196af731263cee66cb8b86afd51da7a01ea05e`. Branch: `review/task1-readiness-20261113`. The subsequent documentation commit records this evidence; obtain its exact hash with `git rev-parse HEAD`. No push, merge, deployment, post or submission was performed.

## Requirement-to-evidence matrix

Read [requirements.md](../requirements.md) for the actual source register and conflicts. The supplied offer, general handbook and dashboard differ: the handbook says three projects with different scenarios; the offer/dashboard indicate two assigned tasks. The dashboard identifies Task 1 authentication and Task 2 task management. No standalone detailed official authentication rubric was found. Do not silently combine these into an invented official specification.

| Requirement and authority                                                                                                        | Evidence                                                                         | Current status                                                                |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Role-based authentication/JWT service: supplied dashboard Task 1 title                                                           | backend auth/app modules, JWT/profile/ADMIN tests, browser user/admin scenarios  | Implemented and locally verified                                              |
| Relational schema/migrations, validation, role-based REST, audit: common handbook standards                                      | Prisma schema/initial SQL, real PostgreSQL integration tests, safe event records | Locally verified                                                              |
| Tests, README, reproducibility and demonstration: common handbook standards                                                      | testing.md, Windows commands, demo-guide.md                                      | Native checks verified; owner recording pending                               |
| Deployment configuration: common handbook standard                                                                               | Dockerfiles, Compose, deployment.md                                              | Files inspected/YAML parsed; container execution blocked                      |
| GitHub/documentation and original work: supplied offer                                                                           | Public repository exists; local review branch and docs                           | Reviewed changes unpublished; originality requires owner's honest attestation |
| Two tasks/repos and two LinkedIn posts: offer/dashboard internship-wide                                                          | Task 1 repository and unpublished draft only                                     | Internship-wide deliverables incomplete; Task 2 not claimed                   |
| Argon2id, rotating refresh families, replay/concurrency handling, CI, browser regression depth: additional engineering standards | Existing implementation and 27 API/7 browser checks                              | Covered flows pass; hosted CI unexecuted                                      |
| Port ownership regression and explicit frontend quality commands: additional readiness standards                                 | IPC startup acknowledgement, Node regression, shared lint runner                 | New safe fixes verified                                                       |

## Safe changes made in this review

The browser runner previously trusted an HTTP-ready service on port 3001. An unrelated API could therefore receive test mutations. It now waits for an IPC acknowledgement from its own child process before HTTP readiness and browser execution. The server emits that acknowledgement on its actual `listening` event. Express 5 may call a listen callback on an error, so that callback is not proof of successful startup. A regression occupies the port and verifies refusal with zero mutations.

Added explicit frontend typecheck, ESLint and formatting commands, reusing installed backend tooling rather than adding an incompatible parser stack. Added these checks and the runner regression to CI. No auth feature rebuild, schema change or dependency downgrade was necessary. Fresh audit findings were inspected; no safe compatible patch for the remaining development-only chain was established.

## Executed checks and failures

| Check                                                                | Fresh result                                                                |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Prisma generation and initial migration into new disposable database | Passed                                                                      |
| Backend source/test typecheck, build, lint, formatting               | Passed                                                                      |
| Backend real-PostgreSQL integration/config tests                     | 27 passed; final committed-code rerun 11.61s                                |
| Frontend typecheck, build, lint, formatting                          | Passed                                                                      |
| Runner port-collision regression                                     | 1 passed, 2.54s                                                             |
| Playwright using installed Windows Edge                              | 7 passed, 41.2s                                                             |
| Scripts/workflow formatting and YAML parsing                         | Passed; parsing is not execution                                            |
| Backend full dependency audit                                        | Exit 1: four moderate development-tool entries; zero high/critical          |
| Backend production dependency audit / frontend full audit            | Both zero findings, exit 0                                                  |
| Bounded source/history credential scan                               | No matches across 109 reachable blobs/67 current files before review commit |
| Docker/Podman, hosted CI                                             | Not executed: container tooling absent; no authorized remote publication    |

The first collision regression failed because the initial callback-based IPC implementation falsely acknowledged startup. It triggered seven browser launch failures from missing bundled Chromium before application execution. A second attempt timed out/cancelled while startup/build was slow. Switching to the real listening event, confirming the completed build and allowing a 60-second regression timeout fixed the issue. Final regression and Edge application suite passed. See [testing.md](testing.md) for scope and reproduction. No fresh clean-install run occurred today; Nov 10 clean-copy evidence is historical.

## Data, security and remaining risks

Only the newly created `arrowstack_readiness_20261113_test` database was migrated/mutated for this review. No development database reset or schema modification was performed. The committed initial migration works on an empty database; tests cover uniqueness, foreign keys, cascade/anonymized audit behavior and transactional token changes. Prior least-privilege/SCRAM hardening is existing code/configuration, not newly credited here.

Known JWT/database secret values and private-key/GitHub-token patterns were checked without printing them; ignored runtime/database/build files are not tracked. This bounded scan cannot prove absence of all possible secrets. No private PDF or runtime credential is added to Git.

Four moderate ESLint/minimatch-chain development advisories remain. Runtime-only backend and frontend audits are clean. A forced major downgrade or unproven override would trade a visible finding for tooling risk, so neither was applied. Recheck compatible upstream patches before final delivery.

Access JWTs can remain valid for their ten-minute lifetime after logout. Limits are per process/IP; production proxy/HTTPS, backup restoration, load and independent penetration testing are unverified. Web Locks support affects cross-tab refresh coordination; fallback can conservatively revoke a family. Email verification, recovery and MFA are future scope, not falsely declared official Task 1 failures. TypeScript response types do not validate arbitrary network JSON.

Docker images, Compose service startup, health, real container browser flows and shutdown need a Docker-enabled machine. Native success and parsed YAML do not establish container success. Existing volumes must not be deleted to hide migration problems.

## Highest-priority handoff

1. Review this local branch, then obtain approval to publish its commits and run hosted CI; verify the exact candidate commit in the public repository.
2. Run deployment.md's Docker checklist on an enabled machine and retain actual build, readiness and browser evidence; revisit the development-only audit chain.
3. Perform the demo in your own words, record real outcomes without credentials, confirm the dashboard's conflicting project count, review the LinkedIn draft and submit only after approval.

For beginner explanations of the startup fix, verification layers and source authority, read [learning-guide.md](../learning-guide.md). The full internship is not complete merely because Task 1's local flows pass.

Review cleanup: the newly created arrowstack_readiness_20261113_test database was dropped after the checks. Development data was not reset. The local PostgreSQL cluster remains running for normal development. Reproduction requires creating a new disposable database.
