# EduNexus API Integration

## Configure the API URL

Add this line to the frontend repository's root `.env.local` file (beside `package.json`):

```dotenv
NEXT_PUBLIC_API_BASE_URL=https://edunexus-api-anv0.onrender.com
```

The value is the API origin only; endpoint paths already include `/api`. Restart `pnpm dev` after changing local environment variables. Set the same variable in the Vercel environment for each deployment target and redeploy because `NEXT_PUBLIC_*` values are embedded at build time. The committed `.env.example` documents the required value; do not commit `.env.local`.

For production cookie requests, configure the API's `CORS_ORIGINS` or `FRONTEND_PROD_URL` to the exact frontend origin, such as `https://edunexus-omega.vercel.app`. Credentialed CORS must remain enabled. The API sets production cookies as `Secure; HttpOnly; SameSite=None` so cross-origin Axios requests can include them. Some browsers restrict third-party cookies regardless; same-site custom domains or a same-origin backend proxy are more reliable if that affects your deployment.

## Request Architecture

- `src/lib/api/axios.ts` creates the shared Axios client with the environment base URL, JSON headers, a 15-second timeout, `withCredentials`, and a single-flight refresh retry. It never reads or stores HTTP-only cookies or access tokens.
- `src/lib/api/endpoints.ts` is the registry for confirmed API paths.
- `src/lib/api/api-error.ts` converts API, network, timeout, and server failures to a safe `ApiError`; API field details are available in `fieldErrors`.
- `src/features/auth/auth.api.ts` and `src/features/dashboard/dashboard.api.ts` keep feature requests and response types outside UI components.
- Sonner is mounted in the root layout. Forms and logout use API `message` values for success toasts and normalized API errors for failures.

## Authentication Flow

Login submits only `email` and `password` to `POST /api/users/login`. The backend sets HTTP-only access and refresh cookies. The returned access token is not persisted by the frontend. The login success message comes from the response, and navigation to `/dashboard` happens only after that request succeeds.

The public registration form calls `POST /api/users/self-register`, which is a student-only endpoint, then calls `POST /api/users/verify-email` with the email and four-digit code. Successful verification redirects to login. `POST /api/users/resend-verification-code` supports resend. The existing `POST /api/users/register` remains protected for staff-created accounts; it is not used by the public form. Omitted roles default to `student` on the API.

`SessionProvider` calls the protected `GET /api/users/me` when entering the auth or dashboard route groups. `SessionRouteGate` redirects authenticated visitors away from auth pages and unauthenticated visitors away from dashboard routes. The Axios response interceptor retries one unauthorized request after `POST /api/users/refresh`; tokens remain in HTTP-only cookies.

## Dashboard Data

`GET /api/dashboard` supplies role-dependent data for admins, teachers, and students. The dashboard renders only fields returned by this endpoint and the safe user from `/me`; it does not treat the old e-commerce sample charts or table as connected data. The API currently returns `403` for unsupported roles such as parents. Dashboard authorization is enforced by the API in addition to the frontend route gate.

## Add an API Call

1. Add the confirmed path to `API_ENDPOINTS` in `src/lib/api/endpoints.ts`.
2. Define request and response types next to the owning feature.
3. Add a typed function in that feature's `*.api.ts` module:

```ts
export function getSubjects() {
  return apiClient
    .get<ApiEnvelope<Subject[]>>(API_ENDPOINTS.subjects.list)
    .then(({ data }) => data);
}
```

4. Call that function from the feature UI or hook. Catch errors with `normalizeApiError`, show `toast.error(error.message)`, and never display raw Axios errors or store bearer tokens in browser storage.