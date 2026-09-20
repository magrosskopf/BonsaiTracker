# Bonsai Tracker Operations

## Runtime Architecture

- Supabase Auth handles Google login, email/password auth, optional Magic Links, browser sessions, refresh and logout.
- Browser code uses Supabase only for Auth with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
  For self-hosted Supabase behind Kong, this key must be the public anon JWT, not a Supabase Cloud `sb_publishable_...` key.
- Next.js API Routes remain the application data boundary and validate `Authorization: Bearer <access-token>`.
- Flutter uses the versioned Public Client API under `/api/v1/...` for application data. It keeps Supabase Auth direct and sends the Supabase access token as `Authorization: Bearer <token>`.
- Data API, service-only RPCs and private Storage are accessed only server-side with `SUPABASE_SECRET_KEY`.
- Supabase CLI migrations live in the external local Supabase project at `../supabase/supabase/migrations/` by default.
- Pflegeplan access is an internal entitlement updated from Stripe subscription webhooks; Checkout success/cancel URLs only navigate users back into context.

## Environment Policy

- Development uses only the local Supabase stack.
- Production uses only the self-hosted Supabase stack.
- Do not point local development at the self-hosted production Supabase instance.
- As of 2026-09-06, the self-hosted production Supabase schema does not yet include the Pflegeplan Paywall schema changes. The canonical migration lives in the local Supabase repo at `../supabase/supabase/migrations/202609060001_care_plan_paywall.sql`; apply it to production before enabling or verifying the paid Pflegeplan feature there.

## Flutter Public Client API

- Configure Flutter with `API_BASE_URL`, `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. The publishable key is only for Supabase Auth and explicitly public client flows.
- Public Client API responses use `{ ok, data?, error? }` and live under `/api/v1/...`.
- Private `/api/v1/...` routes require Bearer Auth and app-integrity headers: `X-Bonsai-App-Integrity` and `X-Bonsai-Platform: ios|android`.
- Production enforces app integrity fail-closed. Local development can disable enforcement with `PUBLIC_CLIENT_APP_INTEGRITY_MODE=off` or use an explicit dev bypass token hash.
- Supabase Auth redirect URLs must include the web callback and the iOS/Android deep-link callback URLs for the Flutter app.

## Local Development

```bash
npm ci
npm run supabase:start
npm run supabase:reset
npm run test:db
npm run supabase:types
npm run dev
```

If the external Supabase project is not in `../supabase`, set `BONSAI_SUPABASE_PROJECT_ROOT` to its project root before running Supabase CLI scripts.
The Pflegeplan Paywall migration belongs in the external Supabase project at `../supabase/supabase/migrations/202609060001_care_plan_paywall.sql`; keep migrations there as the source of truth before running `npm run supabase:types`.

## Pflegeplan Billing

- Set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_CARE_PLAN_PRICE_ID`, `STRIPE_SUPPORTER_PRICE_ID` and `NEXT_PUBLIC_APP_URL`.
- Configure Stripe Checkout with annual EUR Prices for Plus and the 5.99 EUR Supporter plan, then send subscription webhooks to `/api/stripe/webhook`.
- Configure the Stripe Customer Portal to allow switching between the Supporter and Plus Prices; the app prevents two simultaneous app subscriptions.
- The app treats Stripe `active` and `trialing` subscriptions as active Pflegeplan access. Other subscription states revoke generation access but keep existing system reminders visible.

## Supabase Auth

- Enable the Google provider in Supabase Auth.
- Enable the Email provider in Supabase Auth and allow password-based signups.
- Configure the local redirect URL in Supabase: `http://localhost:3000/auth/callback`.
- Add the production redirect URL later when a production domain exists: `https://<production-domain>/auth/callback`.
- Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for browser auth. Self-hosted/Kong deployments require the anon JWT as the browser key; using a Cloud `sb_publishable_...` key against Kong returns `401 Unauthorized`.
- Keep server-only Supabase access on `SUPABASE_SECRET_KEY` and `SUPABASE_STORAGE_BUCKET`. Self-hosted/Kong deployments require the service-role JWT as the server key.
- Configure email confirmations deliberately; confirmed signup and password-recovery links should both return to `/auth/callback`.
- The Magic Link fallback stays hidden by default and can be enabled with `NEXT_PUBLIC_AUTH_EMAIL_FALLBACK_ENABLED=true`.
- For Flutter, configure Supabase deep-link redirects per environment before enabling Magic Links, password recovery or OAuth in native builds.

## Operations

- Validate local stack: `npm run validate:local-supabase`
- Cutover and rollback: `docs/supabase-sdk-cutover.md`
