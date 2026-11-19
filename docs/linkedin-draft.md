# LinkedIn draft - Task 1 (not published)

For my Arrowstack Full Stack Development internship, I built and reviewed a role-based authentication microservice using TypeScript, Express, PostgreSQL/Prisma and React.

The project covers registration, Argon2id password hashing, short-lived JWTs, USER/ADMIN authorization, refresh-token rotation and audit records. A fresh database migration and local API/browser checks verify the core flows, including denied access, session recovery and refresh/logout races.

The strongest lesson: hiding an admin button cannot enforce authorization. Server-side checks and tests must establish the boundary.

Source: https://github.com/Alliance2k2/arrowstack-auth-microservice
Demo: [add recording link after owner review]

The reviewed source is published. See the current test evidence for hosted CI status. Fresh-stack Docker verification passed in hosted CI; this remains an internship demonstration, not a production security certification.

#Arrowstack #FullStackDevelopment #TypeScript #PostgreSQL #SoftwareTesting

Before posting: verify final remote commit and evidence, add a real recording, confirm the correct official organization tag and portal posting cadence. Do not paste tokens, account data or private internship documents.
