# Lesson 3: HTTP and compilation

The initial checkpoint served only a health endpoint. The current backend also authenticates users and connects to PostgreSQL; use README for current setup.

Node executes JavaScript. TypeScript checks source and compiles .ts into ignored dist/. npm runs named package.json commands. Express maps HTTP methods/paths to handler functions. Lockfiles preserve dependency resolutions; node_modules is installed output, not source to edit.

app.ts defines middleware and routes without starting a network listener. server.ts connects the database, listens using validated HOST/PORT and handles shutdown. This separation lets tests exercise the application independently. HOST defaults to loopback; containers override it explicitly.

A GET to /api/v1/health matches the route and returns JSON/status 200. It proves liveness, not database readiness. /api/v1/ready checks SQL and returns a safe 503 if unavailable. Auth routes additionally apply validation, origin/identity/permission rules.

From configured backend: npm run typecheck, npm run build, npm start. In another terminal: Invoke-RestMethod http://127.0.0.1:3000/api/v1/health . Stop with Ctrl+C. Editing source without rebuilding does not change npm start's compiled output.

Questions: Why separate app/server? What does compilation prove? Why distinguish liveness/readiness? Exercise: trace one request through a handler and explain its status, headers and JSON without exposing tokens.
