# Requirements and scope

Task 1: Role-based authentication with registration, login, USER profiles, ADMIN account listing, and rotating refresh sessions.

The owner explicitly requested this project and a separate repository. The implementation uses React, TypeScript/Express, PostgreSQL and Prisma. Core checks cover registration, credential validation, JWT/profile access, USER denial of administrator actions, ADMIN listing, refresh rotation/replay, expiry and logout.

Shared engineering deliverables include validation, safe errors, audit events, relational migrations, API documentation, tests, Docker configuration and CI. Stronger session and concurrency protections are implementation decisions; they are not presented as verbatim official criteria.
