> Historical scope notes. Use [current requirements](../requirements.md) and [current readiness](../submission-readiness.md).

> Historical context: use [2026-11-19 readiness](submission-readiness-20261119.md), [testing](testing-20261119.md) and [requirements comparison](requirements-comparison-20261119.md) for current status.

# Task 1 requirements: source authority and evidence

Review date: 2026-11-13. Target: Role-Based User Authentication & JWT Microservice. Do not confuse the current dashboard assignment with the different scenarios in the generic handbook.

## Source register

| ID  | Source actually available                                                                            | What it establishes                                                                                                                                                                                                                                   |
| --- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O1  | Arrowstack offer-letter PDF in the parent workspace, page 1                                          | Two assigned project tasks, GitHub/version control, clean documentation, two LinkedIn posts in the evaluation table; tenure Nov 12-Dec 12, 2026; original-work/owner responsibility                                                                   |
| O2  | 02_Arrowstack_Full_Stack_Development_Internship.pdf, parent workspace, pp. 1-3                       | General handoff/evidence rules; role access, REST integration, relational migrations, validation/errors, audit records, deployment configuration; README/tests/demo and reproducibility. Stack is recommended and documented alternatives are allowed |
| D1  | User-supplied dashboard screenshot in the conversation (Nov 9), echoed by the supplied master prompt | Mandatory Task 1 authentication/JWT, mandatory Task 2 task management, optional commerce task; minimum two repositories/two demo posts                                                                                                                |
| E1  | Owner's master prompts and subsequent engineering instructions                                       | Our detailed stack, refresh rotation/replay, Argon2id, exact endpoints, test cases, Docker/CI, security hardening and learning requirements                                                                                                           |

O1/O2 are official supplied PDFs, not externally authenticated documents. D1 is portal evidence supplied by the owner, not a live portal inspection or a dedicated Task 1 rubric export. E1 is additional agreed engineering scope, not an official Arrowstack technical specification.

The handbook says exactly three projects and describes B2B orders, employee requests and SaaS analytics. The offer/dashboard require two minimum and the current task title differs. This review follows D1 and the owner's explicit current instruction. It does not claim an authentication service implements the handbook's B2B scenario. The offer's table says two LinkedIn posts while its body says weekly milestone summaries: confirm the final portal/cadence before submission rather than silently equating these.

## Requirement-to-evidence matrix

| Requirement                                                                  | Authority                    | Evidence in current review                                                             | Status                                                           |
| ---------------------------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Role-based authentication and JWT service                                    | D1 title/current owner scope | auth.ts/app.ts; USER/ADMIN and invalid/expired JWT API cases; user/admin browser flows | Verified locally                                                 |
| REST, relational DB and migrations                                           | O2 common standard           | Schema/initial SQL; empty review database migration and integrity tests                | Verified locally                                                 |
| Validation and safe errors                                                   | O2 common standard           | Invalid input/JSON, bad credentials, forbidden requests, safe outage/readiness tests   | Verified locally                                                 |
| Audit-friendly activity                                                      | O2 common standard           | Registration/login/failure/denial/refresh/logout actions; audit API assertions         | Verified locally                                                 |
| Deployment-ready configuration                                               | O2 common standard           | Native build/start configuration reproduced; Docker recipe inspected/YAML parsed       | Native verified; containers unverified                           |
| README, requirements, decisions, limitations and dated log                   | O1/O2                        | README and docs/ including this matrix, testing.md and progress.md                     | Prepared/reviewed                                                |
| Validation evidence and final demo                                           | O2                           | 27 integration tests, seven browser scenarios, runner guard; scripted demo             | Automated evidence verified; owner recording/explanation pending |
| GitHub source and professional handoff                                       | O1/O2                        | Public remote main a05c4b1; improved local source 8e953f3 plus this review             | Remote does not yet contain review fixes                         |
| Two project repositories/two demo posts                                      | O1/D1, internship-wide       | This repository is Task 1; no post published by this review                            | Not claimed complete; Task 2 separate                            |
| Original work and intern can explain decisions                               | O1/O2                        | Commit history, lessons, demo questions                                                | Owner attestation/understanding cannot be proven by tests        |
| Argon2id, ten-minute JWT, seven-day refresh family, replay/logout race tests | E1 additional standards      | Existing implementation and backend regressions                                        | Verified locally; not invented official detail                   |
| Exact stack, OpenAPI, Docker, CI, four viewport widths and quality commands  | E1 additional standards      | Builds/checks/browser evidence, contracts/recipes/workflow                             | Native checks verified; Docker/hosted CI unexecuted              |

## Scope and success

This simulated identity service lets USER retrieve its own profile and ADMIN list accounts, with server-side denial of unauthorized access. Success is defined by reproducible positive/failure cases and handoff evidence, not fabricated performance or security scores. Password recovery, MFA, email verification and Task 2 are future/out-of-scope features, not missing official Task 1 requirements established by these sources. There is no standalone detailed official authentication rubric in the workspace; do not claim unseen portal criteria are satisfied.
