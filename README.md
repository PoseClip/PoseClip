# POSECLIP

A fashion app shaped like a full-screen digital magazine. Creators post looks shot from six angles and tag each piece with height, size worn and fit. Shoppers buy pieces from people built like them. Indie designers sell through Seller Hub.

POSECLIP LLC (a Monexiom Holdings Inc. company). Never mix POSECLIP code, assets, colors or copy with Stiqhy, Pliqture or PopGlyph.

## Stack

Expo (React Native, TypeScript) with Expo Router · Supabase (auth, Postgres, storage, edge functions, RLS on every table) · Stripe Connect · Reanimated · VisionCamera · Jost via `@expo-google-fonts/jost`.

## Run it

```bash
npm install
cp .env.example .env   # Supabase URL + anon key (screens run on sample data without them)
npx expo start
```

VisionCamera, SecureStore and local authentication need a development build rather than Expo Go:

```bash
npx expo run:ios
```

## Check it

```bash
npm run typecheck
npx eslint src scripts
npm test
npm run routes:check   # regenerates docs/ROUTES.md and warns on links the design has that a screen lacks
```

## Where things are

| Path | What |
|---|---|
| `design/*.dc.html` | The approved design, one file per screen. Open in a browser at 390 × 844. Source of truth. |
| `docs/` | Screen inventory, tokens, layout/HIG rules, product rules, QA checklist, routes table. |
| `src/app/` | Expo Router routes, one per design file (`design/Settings.dc.html` → `/Settings`). |
| `src/theme/` | Tokens and the Jost `Text` components. |
| `src/motion/` | The three springs (snappy 380, smooth 610, bouncy 760), `Rise` stagger, `Hero`. |
| `src/ui/` | The kit: `Press` (44 pt hit areas, 0.97 press), `Button`, `Switch`, `Chip`, `Row`, `Field`, `Header`, `TabBar`, `Sheet`, `Toast`, states, `Figure`, `Wordmark`, `AngleRing`, icons. |
| `src/lib/rules/` | Business and safety rules (fees, memorial, age, usernames, invites, messaging) with tests. |
| `src/state/` | Session, bag, lookbooks and the create-flow draft. |
| `supabase/` | Schema, server-side rules and RLS. |

See `CLAUDE.md` for the build guide and `docs/ROUTES.md` for what's built.
