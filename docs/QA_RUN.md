# QA run · December 2026

How the build was checked against `QA_CHECKLIST.md` before the first pull request, and what each check found. Re-run the same way after large changes.

## 1. Side-by-side visual QA (all 151 iPhone screens)
Each `design/<Screen>.dc.html` was rendered in Chromium at 390 × 844 next to the app's web build of the same route (`npx expo start --web`), and the pairs were reviewed. About 90 mismatches were fixed, 6 of them in the shared kit (field underlines, uppercase filter chips, text-only wordmark headers, the upload-arrow share icon, button and avatar weights, opaque tab bar). Known web-only differences were ignored: no top inset, no status bar, shorter tab bar, toned blocks for photos.

## 2. Runtime navigation crawl
Every screen was loaded on web and every control with a button, link, radio, tab, switch or checkbox role was tapped once. Result: 0 controls that could not be tapped, 0 page or console errors, and every link the design names (`docs/screens.json` → `goesTo`) either navigated as designed or sits behind the state the design gates it on (a typed code, all six angles shot, the Past tab, the Sound tool, the share sheet's second step, a coach overlay, the Pro plan).

## 3. Server rules
`supabase/tests/run.sh` applies the migration to a local PostgreSQL and runs `supabase/tests/rules.sql`: age gate, reserved usernames, memorial guard, 20% split with card processing on top, the creator-payout trigger under the seller's own RLS, invite seats, the $100 cash-out gate and ledger, teen role/consent/messaging, selling 18+.

## 4. Static checks
`npm run typecheck` · `npx eslint src scripts` · `npm test` (kit render tests + rules) · `npm run routes:check` (152/152 built, 0 link warnings). A code review of the branch found and fixed: the payout trigger blocked by RLS, a cash-out balance that never went down, invite seats burnable by anonymous calls, stale refresh-token chunks in the Keychain, and a few timers that outlived their screens.

## Open product decisions (kept as the design says)
- CashOut copy "No minimum" vs the $100 rule in `fees.ts`.
- ProPlans "save $50" vs the computed $58.
- DemandStudio 15% vs the 10% in `CANVAS_NOTES.md`.
- Fit-verified split: creator 10% of the sale (code) vs "creators 85%" of the 25% fee (canvas note).
- Payout figures printed on the money screens (instant 1.5%, Apple 1.7%, Top-creator threshold, 1099 thresholds) live in local constants with TODOs.

## Not covered yet
Nothing has run on a simulator or device: camera, Face ID, haptics, Dynamic Type, Reduce Motion and the real safe-area insets need `npx expo run:ios`.
