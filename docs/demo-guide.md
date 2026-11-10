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

## Unpublished LinkedIn draft

Project: Arrowstack Identity - a role-based authentication service for Arrowstack Full Stack Development Task 1.

Problem: reliable identity and server-enforced access rather than hidden browser buttons. Stack: TypeScript, Node.js/Express, PostgreSQL/Prisma, Argon2id, JWT, React/Vite and OpenAPI. Features: registration/login/profile, USER/ADMIN, rotating refresh sessions, replay detection, logout and safe audit events.

Engineering work includes a concurrency fix for overlapping refresh/logout, explicit session-expiry and outage handling, cross-tab refresh coordination, separate database privileges, and real PostgreSQL/browser tests. Exact counts and unverified Docker/tooling limits are in the repository report.

Learning topics to describe after understanding them: request flow, transactions/locks, authentication vs authorization, and why a build is not a security test.

Repository: https://github.com/Alliance2k2/arrowstack-auth-microservice
Demo/video: add after recording. Tag the official dashboard-listed Arrowstack account; do not guess its handle. Review-branch changes remain local and reviewers need repository access. Do not claim personal learning experiences you have not demonstrated. No post was published. Task 2/post two remain separate.
