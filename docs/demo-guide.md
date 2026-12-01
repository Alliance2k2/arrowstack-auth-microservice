> Current checks: [verification guide](testing.md) and [readiness](submission-readiness.md). Counts in older evidence apply to their stated commit.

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

1. Minute 0-1: explain the problem, browser/API/database boundaries and Task 1 scope. Show architecture and the actual requirements comparison.
2. Minute 1-3: demonstrate registration (201), wrong-password login (401), successful login (200), profile (200) and a USER calling ADMIN (403). Show status and safe identity fields only.
3. Minute 3-4: reload to restore the refresh session, sign out (204) and reload to confirm the login screen. Explain that an already issued access JWT retains its short lifetime.
4. Minute 4-5: sign in as the privately provisioned administrator and show the paginated account list. Explain why hiding a button is insufficient authorization.
5. Minute 5-7: show the actual API, runner and browser results in the [current readiness report](submission-readiness.md). Explain one concurrency test and why an unrelated port listener must be rejected.
6. Final minute: show the actual hosted CI and Docker results for the submitted commit; identify any pending checks and disclose production limitations; point to the exact reviewed commit. Show the exact published commit and identify any later local changes.

Before recording, follow README in separate Windows terminals and confirm readiness. Use disposable accounts and privately provision the development admin; do not display environment files, admin setup variables, cookies, request authorization headers or password managers. Stop recording before setup containing secrets. The automated outage/expiry cases use controlled test behavior; label them as tests rather than editing the development database to stage a demo. Recording is still pending.

## LinkedIn draft

Use [the current separate draft](linkedin-draft.md). It remains unpublished.
