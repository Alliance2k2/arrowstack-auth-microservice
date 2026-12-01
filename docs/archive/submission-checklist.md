> Historical record. Results below apply only to the stated date and commit. See [current submission readiness](../submission-readiness.md) and [verification instructions](../testing.md).

> Historical 2026-11-13 checklist. Current status is in [2026-11-18 readiness review](submission-readiness-20261118.md); dependency counts below are historical.

# Submission checklist ? verified 2026-11-13

Evidence: [final review](final-engineering-review.md), [requirements](../requirements.md), [test results](testing.md). Local branch: `review/task1-readiness-20261113`; source checks cover `12196af731263cee66cb8b86afd51da7a01ea05e`.

## Verified locally

- [x] Registration/login/profile, USER denial and ADMIN listing.
- [x] Refresh rotation/replay/expiry/logout, including concurrent operation schedules.
- [x] Initial migration on a new database and SQL integrity/audit checks.
- [x] Backend typecheck/build/lint/format and 27 passing tests.
- [x] Frontend typecheck/build/lint/format and seven passing Edge browser scenarios.
- [x] Responsive widths 320/390/768/1440, keyboard and navigation assertions.
- [x] New runner safety regression: one passing test, unrelated API receives zero mutations.
- [x] Fresh dependency audits: zero runtime/backend and frontend findings; four moderate backend development findings disclosed.
- [x] Bounded current/history secret scan found no matches; runtime data/build/dependencies ignored.
- [x] Windows setup, requirements comparison, demo/post draft and beginner explanations updated.
- [x] Review work isolated on a local branch; no publication or submission.

## Unverified or pending

- [ ] Fresh npm ci/clean checkout today (Nov 10 evidence is historical).
- [ ] Docker build, Compose readiness, real container flows, logs and shutdown: Docker/Podman absent.
- [ ] Hosted CI execution: configuration exists, new commits remain local.
- [ ] Resolve or explicitly acknowledge four moderate development-only lint advisories.
- [ ] Approve publication of reviewed commits; public main currently remains `a05c4b1143281bab8667a5db3792bd1893805ad8`.
- [ ] Personally perform/explain and record the demonstration without secrets.
- [ ] Verify reviewer can see the exact submitted commit and correct portal fields.
- [ ] Confirm conflicting handbook/offer/dashboard project counts with internship owner.
- [ ] Review/tag/publish LinkedIn draft only after approval.
- [ ] Submit Task 1 through the official dashboard only after approval.

Production HTTPS/proxy, load, backup restoration and independent security/accessibility certification are not claimed. Task 2 and the second LinkedIn post remain separate internship deliverables. Local demonstration readiness does not mean the linked older main branch is ready for submission.
