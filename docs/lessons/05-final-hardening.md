# Lesson 5: Correctness under concurrency

## Milestone 1 - Family-wide session locking

Changed backend/src/auth.ts and tests/concurrency.test.ts. The old code revoked rows visible to one SQL statement; a simultaneous refresh could insert a replacement after that statement's snapshot. We reproduced a usable replacement surviving logout.

Refresh, logout, and replay rejection now acquire the same PostgreSQL transaction advisory lock keyed by familyId. It is released automatically on commit/rollback. Statements after waiting see the preceding operation's committed rows under READ COMMITTED. All three paths must retain this locking convention. A lock hash collision only serializes unrelated families; it cannot grant access.

Think of Python's `with lock:` around a shared dictionary update, except this lock coordinates independent server processes through PostgreSQL. Do not substitute an in-process JavaScript mutex: it would fail with two API instances.

The tests deliberately queue operations at a database lock barrier, rather than hoping random timing exposes the race. Both refresh-first and logout-first schedules must reject renewal afterward. Run npm test with a disposable local _test database. The existing short-lived access JWT can still work until expiry; refresh revocation is a different guarantee.

Study: transactions, READ COMMITTED snapshots, locks, and race schedules. Exercise: explain why an atomic update of one token did not guarantee atomic family revocation.

## Milestone 2 - Boundaries, errors, and configuration

Changed app.ts, config.ts, server.ts, prisma.config.ts, and frontend/src/api.ts/main.tsx. Cookies now expire at the stored absolute deadline. A database outage returns a safe error without deleting the refresh cookie. Login failures and ADMIN denials produce credential-free audit actions. Login/register are rate limited separately from session lifecycle actions. Startup rejects public/repetitive secret placeholders and malformed origins; local listening defaults to loopback.

Native local PostgreSQL now requires passwords, and the runtime role has table access without superuser/schema-creation privileges. Its separate migration URL lives only in the ignored backend/.env. Data and the prior configuration were preserved. On a new machine, create equivalent roles using the deployment instructions; ignored machine-local configuration is not part of a clone.

Frontend network failures are distinct from 401. A failed renewal returns to login and removes stale account state; a temporary outage leaves the session available for retry. An in-flight response cannot restore a token after logout. Web Locks serialize cookie refreshes across browser tabs; a shared Promise handles calls inside one tab.

Study: HTTP status codes, least privilege, browser cookies, Promise vs cross-tab locks, and discriminating errors. Exercise: disconnect the API and explain why the app should say unavailable rather than incorrectly claiming a password is wrong.

## Verification notes

Backend source AND test TypeScript are checked. New meaningful tests cover logout overlap, configuration rejection, transient database failure, deletion behavior, and security audit events. Final counts and exact commands belong in docs/testing.md and docs/final-engineering-review.md. Never copy generated dist files or credentials into a submission.
