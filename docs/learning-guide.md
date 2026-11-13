# Learning guide

Use README for current runnable commands. Older lessons are historical explanations, not current setup instructions. Follow a request from browser to middleware, auth rule, SQL and response, then run a relevant check.

1. lessons/01-architecture.md: browser/API/database boundaries.
2. lessons/02-javascript-node.md: objects, functions, imports and async compared with Python.
3. lessons/03-first-backend.md: Express app vs listener, compilation and HTTP.
4. lessons/04-authentication-walkthrough.md: schema, hashing, JWTs, roles, sessions and UI.
5. lessons/05-final-hardening.md: concurrency fix, least privilege, error recovery and evidence.

## Backend milestone

Files: auth.ts/app.ts/config.ts/server.ts and backend/tests. The old atomic token update did not serialize family revocation. A PostgreSQL transaction lock now coordinates refresh/logout/replay across processes. Imagine Python's `with lock:` protecting shared state, but the database holds the lock for every server. Run the dedicated-database suite and explain both operation orderings. Study transactions, READ COMMITTED snapshots, atomicity vs isolation, and 401 vs 403 vs 503.

## Frontend milestone

Files: api.ts/main.tsx and frontend/tests. A Promise coordinates one tab; Web Locks coordinate cookies shared by tabs. Expiry clears account state; outages remain retryable; a generation check ignores late post-logout results. Run the browser harness and inspect status without copying tokens. Study Promise lifetime, effect cleanup, browser cookies, and HTTP error models. TypeScript describes an expected response but does not validate arbitrary network JSON.

## Operations milestone

Runtime has table access, not schema/superuser privileges. Migration secrets are loaded only by CLI; test databases are separate and disposable. scripts/verify-browser.mjs and CI describe reproducible checks. Docker config still needs runtime evidence. Study environment inheritance, lockfiles, Git ignores and least privilege.

Exercise: demonstrate one success, one failure and one concurrency test without reading an answer. Explain why logout does not instantly revoke a ten-minute JWT, why builds are not security tests, and which checks remain unverified. Record only actual outcomes, without secrets.

## What the final readiness changes teach

1. **A process starting is different from a service listening.** In backend/src/server.ts, the server emits `listening` only after the port is bound. Express 5 can call the listen callback with an error, so that callback alone did not prove success. Read the [official Express migration guide](https://expressjs.com/en/guide/migrating-5/).
2. **Test isolation includes ownership.** A healthy response on port 3001 might come from someone else's application. The runner now waits for a message from the exact child process it spawned (IPC means communication between processes), then checks HTTP readiness. Its regression deliberately occupies the port and asserts zero mutations. This protects data before running destructive tests.
3. **Verification has separate layers.** Typecheck catches inconsistent types; lint checks code rules; formatting checks style; build produces runnable assets; integration tests exercise HTTP and real SQL; browser tests exercise the UI. None substitutes for the others. A migration applied on an empty test database proves more than merely reading its SQL.
4. **Shared tooling needs explicit prerequisites.** scripts/check-frontend.mjs loads the backend's supported lint stack. This avoids another incompatible parser dependency, but means both apps must be installed. Frontend commands make the check visible to learners and CI. The workflow is a recipe until a hosted run actually succeeds.
5. **Evidence and requirements have different authorities.** An official dashboard task title is a requirement source. Our choice of Argon2id or an IPC safety test is an engineering standard. Passing local tests is evidence about covered behavior, not proof of every possible behavior or a completed internship submission.

Practice: explain why the collision test must fail before any browser mutation, locate its child-process message and cleanup handlers, then compare one official matrix row with one additional engineering row. Do not edit generated dist files: change TypeScript source and rebuild.
