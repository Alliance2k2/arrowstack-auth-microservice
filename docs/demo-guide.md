# Demonstration and LinkedIn draft

Use disposable accounts; hide passwords, tokens, cookies and environment values. These are expected outcomes, not fabricated evidence.

| Action                                             | Expected result                                          |
| -------------------------------------------------- | -------------------------------------------------------- |
| Follow README startup                              | Ready API and UI on 127.0.0.1:5173                       |
| Register with invalid then valid details           | Validation error, then USER created                      |
| Incorrect then correct login                       | Generic failure, then Overview                           |
| Open Profile                                       | Safe identity, no password hash                          |
| Run USER denial snippet below                      | 403 without printing credentials                         |
| Reload; inspect refresh STATUS only                | Renewal 200; session restored                            |
| Sign out; privately provision/sign in as dev admin | ADMIN navigation appears                                 |
| Open Administration                                | Paginated account list enforced by backend               |
| Sign out and reload                                | Login screen; family cannot renew                        |
| Exercise outage/expiry browser tests               | Clear unavailable/expired behavior and safe recovery     |
| Run API/browser suites                             | Actual results match testing.md; explain race regression |

Vite-only console snippet using the existing in-memory token without displaying it:

```javascript
const { api } = await import('/src/api.ts');
try {
  await api('/admin/users');
} catch (error) {
  console.log('Administrator endpoint status:', error.status);
}
```

Development admin provisioning is in README. Explain request flow, hashing vs encryption, current-role authorization, transaction locks, cookie rotation, and the remaining ten-minute access-JWT logout window. Final recording and your own explanation are still owner tasks.

## Presentation plan (six to eight minutes)

1. Minute 0?1: explain the problem, browser/API/database boundaries and Task 1 scope. Show architecture and the actual requirements comparison.
2. Minute 1?3: demonstrate registration (201), wrong-password login (401), successful login (200), profile (200) and a USER calling ADMIN (403). Show status and safe identity fields only.
3. Minute 3?4: reload to restore the refresh session, sign out (204) and reload to confirm the login screen. Explain that an already issued access JWT retains its short lifetime.
4. Minute 4?5: sign in as the privately provisioned administrator and show the paginated account list. Explain why hiding a button is insufficient authorization.
5. Minute 5?7: show actual 27 API, one runner regression and seven browser results from testing.md. Explain one concurrency test and why an unrelated port listener must be rejected.
6. Final minute: disclose Docker/hosted CI and development audit limits; point to the exact reviewed commit. Do not imply that local changes already exist on public main.

Before recording, follow README in separate Windows terminals and confirm readiness. Use disposable accounts and privately provision the development admin; do not display environment files, admin setup variables, cookies, request authorization headers or password managers. Stop recording before setup containing secrets. The automated outage/expiry cases use controlled test behavior; label them as tests rather than editing the development database to stage a demo. Recording is still pending.

## Unpublished LinkedIn draft

Project: Arrowstack Identity - a role-based authentication service for Arrowstack Full Stack Development Task 1.

Problem: reliable identity and server-enforced access rather than hidden browser buttons. Stack: TypeScript, Node.js/Express, PostgreSQL/Prisma, Argon2id, JWT, React/Vite and OpenAPI. Features: registration/login/profile, USER/ADMIN, rotating refresh sessions, replay detection, logout and safe audit events.

Engineering work includes a concurrency fix for overlapping refresh/logout, explicit session-expiry and outage handling, cross-tab refresh coordination, separate database privileges, and real PostgreSQL/browser tests. Local verification passed 27 API tests, one test-runner safety regression and seven Edge browser tests. Docker execution and hosted CI remain pending; four moderate development-only audit findings are disclosed.

Learning topics to describe after understanding them: request flow, transactions/locks, authentication vs authorization, and why a build is not a security test.

Repository: https://github.com/Alliance2k2/arrowstack-auth-microservice
Demo/video: add after recording. Tag the official dashboard-listed Arrowstack account; do not guess its handle. The repository is public, but the reviewed branch changes remain local until publication is approved. Verify the exact candidate commit before sharing this draft. Do not claim personal learning experiences you have not demonstrated. No post was published. Task 2/post two remain separate.
