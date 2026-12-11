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

Server-rule tests (runs the migration and `tests/rules.sql` on a throwaway local Postgres; the `auth` schema is stubbed by `tests/local-auth-stub.sql`):

```bash
supabase/tests/run.sh
```

It checks: under-16 refused, reserved usernames held, memorial text forces a look private, the 20% split with 2.9% + 30¢ on top, a seller marking an order delivered schedules the creator's payout under the seller's own RLS, invite seats can't be burned by anonymous or repeat calls, the $100 cash-out gate with a W-9 first and a ledger that lowers the balance, 16–17s forced to Stylist with consent pending and only messaged by people they follow, and selling being 18+.
