# Lesson 1: Architecture fundamentals

Historical first checkpoint: the empty scaffold was later removed. See docs/architecture.md for actual current files.

Frontend runs in the browser; backend accepts requests and enforces rules; PostgreSQL stores related data. Follow React -> proxy -> Express -> business logic -> Prisma -> PostgreSQL -> JSON -> React. Your Python functions/modules knowledge transfers to backend modules; HTTP connects separate processes.

The backend checks identity and current role. Hidden links never enforce authorization. Source is in src, not generated dist or installed node_modules.

Questions: Which layer enforces ADMIN? What survives restart? Why keep database credentials out of browser code?

Exercise: trace GET /api/v1/users/me through the actual source and explain every boundary.
