# Requirements and evidence

Active dashboard scope: Task 1 authentication/JWT service. The handbook supplies shared engineering standards; the owner's master prompt supplies detailed implementation scope. Task 2 remains separate.

| Requirement                                               | Evidence/status                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------- |
| Registration, default USER, validation, normalization     | Verified API/browser tests                                          |
| Argon2id login and safe profile                           | Verified hash, credential, and profile tests                        |
| Expiring JWT and server-side ADMIN                        | Verified invalid/expired/audience and role tests                    |
| Rotation/replay/absolute expiry/logout                    | Verified, including both refresh/logout lock orderings              |
| Relational schema, migration, constraints, audit          | Verified empty test migration, FK/unique/deletion/action checks     |
| Origin checks, safe errors, limits, configuration         | Verified positive/failure tests                                     |
| React integration, expiry/outages, responsive keyboard UI | Seven browser tests, including four viewport widths                 |
| API documentation                                         | Implemented response schemas, cookies, pagination; Swagger verified |
| Docker/Compose                                            | Implemented but unverified: runtime unavailable                     |
| CI workflow                                               | Implemented; hosted execution unverified                            |
| Demo and submission handoff                               | Drafted; owner recording/explanation/reviewer access pending        |

Password recovery, email verification, MFA, account editing and Task 2 are not implemented or claimed required/completed. Production deployment, reviewer access and posts need owner action. See testing.md and submission-checklist.md; code existence alone is not evidence of completion.
