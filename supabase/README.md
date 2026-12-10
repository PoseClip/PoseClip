# POSECLIP · Supabase

Auth, Postgres, storage and edge functions. Row-level security is on for every table.

- `migrations/0001_init.sql` — schema, the rules the server must enforce (age 16+, parent consent for 16–17s, reserved usernames, memorial looks forced private, 20% Seller Hub split with the 10/10 creator share, 85% collab share, per-order creator pay, $100 cash-out with a W-9 first, invite codes: 4 per member, 5 seats, 14 days), and the RLS policies.
- Stripe Connect handles seller and creator payouts; Pro checkout finishes on poseclip.com (Stripe), not App Store purchase. Stripe secrets live in edge-function secrets, never in the app.
- Pro verification (ID + selfie video) goes through an outside ID-verification partner. POSECLIP never stores face data, and the ID is never shown on the profile.

Apply locally:

```bash
npx supabase start
npx supabase db reset
```
