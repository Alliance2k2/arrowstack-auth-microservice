# REST API

Machine-readable contract: backend/src/openapi.json. Open Swagger through http://127.0.0.1:5173/api/docs/ so its browser Origin matches WEB_ORIGIN. Direct port-3000 Swagger has a different origin and cannot perform trusted cookie mutations under the default configuration.

| Method | Route                      | Success/access                                |
| ------ | -------------------------- | --------------------------------------------- |
| GET    | /api/v1/health             | 200 process liveness                          |
| GET    | /api/v1/ready              | 200 SQL readiness; safe 503 on outage         |
| POST   | /api/v1/auth/register      | 201 data.user, always USER                    |
| POST   | /api/v1/auth/login         | 200 data.user/accessToken; refresh cookie     |
| POST   | /api/v1/auth/refresh       | 200 data.accessToken; replacement cookie      |
| POST   | /api/v1/auth/logout        | 204, clears cookie/revokes family; idempotent |
| GET    | /api/v1/users/me           | 200 data.user; Bearer JWT                     |
| GET    | /api/v1/admin/users?page=1 | 200 data.users/total/page; current ADMIN      |

Auth POSTs require exact WEB_ORIGIN as Origin and X-Requested-With: arrowstack-web, including CLI clients. Registration requires email/name/password and rejects extra fields. Password length is 12-128 for registration; login permits 1-128. Admin results use 20 rows/page with createdAt/id descending order.

Errors use error.message; validation adds error.fields path/message pairs. Codes: 400 invalid input/JSON, 401 unauthenticated/invalid refresh, 403 denied role/origin, 404 unknown route, 409 duplicate account, 413 oversized request, 429 login/register limit, 500 safe error, 503 unavailable readiness.

OpenAPI specifies successful response envelopes, errors, pagination and cookie headers. No hashes or refresh credentials are returned in JSON. Access JWTs last ten minutes; refresh families expire absolutely seven days from login and cookie expiry matches. Logout does not instantly invalidate an already-issued JWT.
