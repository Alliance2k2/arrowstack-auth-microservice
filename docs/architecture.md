# Architecture

```mermaid
flowchart LR
    UI[React + memory JWT] --> Proxy[Vite / Nginx same-origin proxy]
    Proxy --> API[Express validation and authorization]
    API --> Auth[Authentication + family transaction lock]
    Auth --> Prisma[Prisma PostgreSQL adapter]
    Prisma --> DB[(PostgreSQL)]
```

One API service and a supporting interface. app.ts owns HTTP boundaries; auth.ts owns credential/session rules; config.ts validates environment; db.ts connects Prisma; server.ts starts/stops; provision-admin.ts is development-only. Frontend api.ts owns credentialed requests and refresh; main.tsx owns forms/account views. The backend, not hidden browser links, enforces permissions.

Login: trusted origin/header -> login limiter -> Zod -> normalized email lookup -> Argon2id -> transaction persists hashed refresh token/audit -> safe JWT/user JSON and HttpOnly cookie. Protected routes verify JWT and reload the current database role.

Refresh, logout and replay revocation take the same PostgreSQL transaction advisory lock derived from familyId. Following READ COMMITTED statements see preceding committed replacements. This closes the reproduced logout race without migrating existing data. Future family mutations must use the same lock; in-process mutexes do not coordinate multiple servers. Hash collisions only serialize unrelated families.

Browser access tokens remain in memory. A Promise coordinates one tab; Web Locks coordinate tabs where supported. Unrecoverable 401 clears account state; temporary failures remain retryable. A generation counter ignores late post-logout refresh responses. Pages use local state rather than URL routing. Runtime response-schema validation remains future work.
