# Arrowstack Identity

Publication authorized on 2026-11-19; see the [publication checkpoint](docs/publication-20261119.md) for current verification limits and the status of earlier reports.

Latest audit: [2026-11-18 review](docs/submission-readiness-20261118.md), [current test evidence](docs/testing-20261118.md), [requirement comparison](docs/requirements-comparison-20261118.md). Earlier dated reports are historical; use the latest audit for current dependency findings and repository readiness.

Task 1: Role-Based User Authentication & JWT Microservice. TypeScript/Express, PostgreSQL/Prisma, and a React demonstration. Task 2 is outside this repository.

Implemented: validated USER registration, Argon2id passwords, JWT/profile, current-role ADMIN listing, absolute-expiry refresh families, rotation/replay detection, serialized logout/revocation, safe audit records, browser origin checks, and responsive UI. Read [test evidence](docs/testing.md), [engineering review](docs/final-engineering-review.md), and [submission checklist](docs/submission-checklist.md) for limits.

## Native Windows setup

Prerequisites: Node.js 24, npm, PostgreSQL (verified with 18). Create an empty development database, a schema-owning migrator and a non-superuser runtime role using [deployment instructions](docs/deployment.md). A fresh clone does not contain the owner's local database or secrets.

From repository root:

```powershell
cd backend
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
if (-not (Test-Path .env.migration)) { Copy-Item .env.migration.example .env.migration }
```

Edit .env with the restricted DATABASE_URL, a random JWT_SECRET, and WEB_ORIGIN=http://127.0.0.1:5173. Set the separate MIGRATION_DATABASE_URL in .env.migration. Both files are ignored. Generate a secret privately:

```powershell
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
npm run db:generate
$env:DOTENV_CONFIG_PATH='.env.migration'
npm run db:migrate
Remove-Item Env:DOTENV_CONFIG_PATH
npm run typecheck
npm run build
npm start
```

After migration, grant the runtime role CRUD on the three application tables (deployment.md). Keep migration credentials out of the API environment. HOST defaults to 127.0.0.1 and PORT to 3000. Stop any existing server before starting another.

Second terminal, from repository root:

```powershell
cd frontend
npm ci
npm run dev
```

Open http://127.0.0.1:5173. Register a disposable account (minimum 12-character password). Use 127.0.0.1 consistently; localhost is a different origin. Readiness: http://127.0.0.1:3000/api/v1/ready . Swagger through the matching frontend proxy: http://127.0.0.1:5173/api/docs/ . Backend dev watches compilation only; rebuild/restart after edits. Frontend dev serves the UI. Stop with Ctrl+C.

## Development administrator

Build backend. In its private terminal with NODE_ENV=development, set ADMIN_EMAIL and ADMIN_PASSWORD to a new email and a unique password of at least 16 characters, then run `npm run admin:create`. Remove both variables afterward. Do not put credentials into shared transcripts. Public registration cannot choose ADMIN; provisioning rejects production and duplicate accounts. No default credentials exist.

## Verification

Backend: `npm run typecheck`, `npm run build`, `npm run lint`, `npm run format:check`. Frontend: `npm run typecheck`, `npm run build`, `npm run lint`, `npm run format:check`. Install both apps first: frontend lint/format commands reuse the backend tooling.

Create a separate local database ending in _test. Tests delete its contents; never use the development database. From backend:

```powershell
$env:NODE_ENV='test'
$env:TEST_DATABASE_URL='postgresql://YOUR_QA_ROLE:YOUR_ENCODED_PASSWORD@127.0.0.1:5432/arrowstack_test'
npm run db:migrate
npm test
npm run build
npm run test:runner
```

From repository root in that test environment, with both apps installed and built:

```powershell
$env:PLAYWRIGHT_CHANNEL='msedge' # Windows Edge; omit for installed Playwright Chromium
node scripts/verify-browser.mjs
```

Install Chromium if needed using `npx playwright install chromium` from frontend. The runner starts/stops isolated API/frontend servers on 3001/5174; development servers on 3000/5173 are left alone. It requires an acknowledgement from its own API process and refuses an unrelated listener on port 3001. Remove test environment variables before returning to development. Full commands/results: testing.md.

## Docker local demonstration

Docker is unavailable here, so execution is unverified. Copy root .env.example to .env and replace all three placeholders with different random hex values:

```powershell
docker compose config --quiet
docker compose up --build -d
docker compose ps
docker compose logs migration backend frontend
```

Open http://127.0.0.1:8080 and verify registration/login. Stop with `docker compose down`; do not add -v unless intentionally deleting the database. Existing volumes require deliberate role/password migration, not deletion. This is local HTTP, not a production deployment. See deployment.md.

## Files and delivery

backend/src is application source; backend/prisma contains schema/SQL; backend/tests contains API/concurrency/config checks; frontend/src and frontend/tests contain UI/browser checks; scripts/verify-browser.mjs supplies repeatable isolation; .github/workflows/task1-qa.yml supplies CI (not remotely executed yet). dist, node_modules, local database, runtime secrets and browser artifacts are ignored.

Repository: https://github.com/Alliance2k2/arrowstack-auth-microservice . Readiness changes remain on local branch review/task1-readiness-20261113 until explicitly authorized for publication. Public main is older than the reviewed candidate. See [requirements and their sources](docs/requirements.md). No production-readiness or independent penetration-testing claim is made.
