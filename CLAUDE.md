# POSECLIP · build guide

POSECLIP is a fashion app shaped like a full-screen digital magazine (POSECLIP LLC, a Monexiom Holdings Inc. company). **Never mix POSECLIP code, assets, colors or copy with Stiqhy, Pliqture or PopGlyph.** US English; the brand is written POSECLIP in the UI.

The owner's original handoff guide is `docs/HANDOFF_BUILD_GUIDE.md`. This file adds how this repository implements it.

## Source of truth
- `design/<Screen>.dc.html` — the approved design, one file per screen, at 390 × 844 pt. The markup gives layout, spacing, type and colors; the `<script type="text/x-dc">` block gives sample data, states and what each tap does (`href` = a route, `onClick` = local state). Open one in a browser from the `design/` folder.
- `docs/screens.json` / `docs/SCREENS.md` — inventory and link map. `docs/ROUTES.md` — what's built (generated).
- `docs/DESIGN_TOKENS.md`, `docs/LAYOUT_AND_HIG.md`, `docs/PRODUCT_RULES.md`, `docs/QA_CHECKLIST.md`, `docs/CANVAS_NOTES.md`.
- Sample photos (`/_blob/…`) are not included: use `Figure` or a toned block as the placeholder.

## Stack and layout of the repo
Expo SDK 58 · React Native · TypeScript · Expo Router (`src/app/`) · Reanimated 4 · react-native-safe-area-context · react-native-svg · react-native-keyboard-controller · VisionCamera · Supabase (`src/lib/supabase.ts`, `supabase/`) · Jost via `@expo-google-fonts/jost`.

```
src/app/<Screen>.tsx     one route per design file: design/Settings.dc.html → /Settings
src/theme/               tokens.ts (colors, radii, spacing, motion), Text.tsx (Text, Label, Display, Sub)
src/motion/              springs.ts (snappy/smooth/bouncy), Rise (staggered rows), Hero
src/ui/                  Press, Button, Switch, Chip/ChipRow, Row/Section, Field, Header/ScreenTitle,
                         Screen/ScreenScroll/BottomBar, TabBar, Sheet/SheetScreen, Toast, Skeleton/EmptyState/ErrorState,
                         Figure/Avatar, Wordmark/AngleClipMark, AngleRing, Icon
src/components/<flow>/   screen-group components (feed, profile, shop, settings, social, discover, onboarding,
                         access, security, runway, inbox, orders, create, fit, help, capture, videoedit,
                         seller, storefront, money, wallet, pro, protools, live, drops); each has an index.ts
src/lib/rules/           business rules with tests (fees, memorial, account, music)
src/state/               createStore + session, bag, lookbooks, draft (create flow)
src/navigation/          screens.ts (generated), PlaceholderScreen
scripts/check-routes.mjs regenerates screens.ts + docs/ROUTES.md, creates placeholders, warns on missing links
supabase/migrations/     schema, server-side rules, RLS
```

Import with the `@/` alias (`@/ui`, `@/theme`, `@/motion`, `@/lib/rules`, `@/state`, `@/components/<flow>`). Reuse a flow's components before adding new ones; `src/ui`, `src/theme`, `src/motion` and `src/state` are the shared kit and change rarely.

## How to build a screen
1. Open `design/<Screen>.dc.html`. Read the markup top to bottom and the script's `renderVals()` for data and behaviour.
2. Replace `src/app/<Screen>.tsx` (the placeholder) with the real screen. Default export, named `<Screen>Screen`.
3. Structure:
   - `<Screen dark?>` → `<Header leading="back"|"close" backHref="/X" center="wordmark"|"Step 1 of 2" right={…} />` → content → `<TabBar active="feed" />` or `<BottomBar>` when the design has one.
   - Scrolling content goes in `<ScreenScroll tabBar form?>` so the last row clears the tab bar and the keyboard never covers a field. Wrap the main column in `<Rise>` for the `.ios-in` entrance; the big photo/figure in `<Hero>`.
   - Fixed, full-bleed layouts (feed, camera) use absolute positioning like the design, but read `useSafeAreaInsets()` for top/bottom; never hard-code 59 or 34.
4. Translate styles 1:1: px → pt, `letter-spacing` → `letterSpacing`, `font-weight` → `weight` on `Text`, uppercase 11 pt tracked text → `Label`, 34 pt light title → `Display` or `ScreenTitle`. Colors come from `color.*` in tokens; when the design uses a one-off value, use that value.
5. Every `href="X.dc.html"` becomes a route string `'/X'` (`router.push('/X')`, `href="/X"` on `Button`/`Row`). `Back`/`Close` use `Header`, which pops or goes to `backHref`. Every `onClick` becomes local `useState` with the same behaviour and copy.
6. Copy is word for word from the design. Keep its `aria-label`s as `accessibilityLabel`s; chips are radios, tab strips tabs, toggles switches.
7. Design "props" (`data-props`: Plan Free/Pro, Payment result, Months…) become `useLocalSearchParams()` with the design's default, so both states can be previewed: `/ProBilling?billing=Payment%20failed`.
8. States: lists get loading (`Skeleton`), empty (`EmptyState` with the copy from `design/AppStates.dc.html`), error (`ErrorState`) and retry.
9. Run `npm run typecheck`, `npx eslint src`, `npm run routes:check` (it lists any screen the design links to that yours doesn't).

## Rules that must hold in code
- **44 × 44 pt hit area on everything tappable.** `Press` grows its hitSlop automatically; keep ≥ 8 pt between neighbours (`ChipRow` does).
- **Nothing under the Dynamic Island or in the bottom 34 pt.** Use insets; `ScreenScroll`, `BottomBar`, `TabBar`, `Sheet` already do.
- **Text never below 11 pt** (`Text` clamps). Support Dynamic Type: rows grow, text wraps.
- **Memorial looks are private only.** `detectMemorial`/`enforceVisibility` in the app; the `looks_memorial_guard` trigger on the server. `Tag` hides commission and gifted when the box is ticked; `Posting` then says the look was saved privately.
- **Fees exactly as designed:** flat 20% Seller Hub fee (10% creator who drove the sale + 10% POSECLIP; POSECLIP keeps 20% with no creator); card processing 2.9% + 30¢ on top; collabs pay creators 85%; Pro $29/mo or $290/yr, 14-day trial. Use `src/lib/rules/fees.ts`, never retype numbers.
- 16+ only; 16–17 need parent consent and can only be Stylists; selling is 18+; passwords ≥ 12 chars; usernames `[a-z0-9._]{3,24}`, reserved names held; invites: 4 per member, 5 seats per code, 14 days.
- Reduce Motion: all springs use `ReduceMotion.System`; `Rise`, `Hero`, `Sheet`, `Skeleton` turn themselves off.
- Share, photo picker and camera flip use the phone's own sheets and APIs. Pro checkout finishes on poseclip.com (Stripe), not App Store purchase.

## Navigation
Single root `Stack` (`src/app/_layout.tsx`), headers off, 380 ms slide; feed tabs cross-fade. Sheet screens (`Unfollow`, `Block`, `LookOptions`, `Report`, `ChatOptions`) are transparent modals built with `SheetScreen`; `CancelOrder` is a full page (normal stack screen). Camera/live screens are full-screen modals. `TabBar` uses `router.navigate` so tabs never stack. Screens with a tab bar in the design: Main, Look, Angles, Runway, Highlights, Profile, Search, Inbox, Notifications, PersonProfile.

## Done means
A screen matches its design file side by side, passes `docs/QA_CHECKLIST.md`, every link and button goes where the design says (`npm run routes:check` is clean for it), and it handles the app states.

## Commands
`npx expo start` · `npx expo run:ios` (dev build; VisionCamera needs it) · `npm run typecheck` · `npx eslint src scripts` · `npm test` · `npm run routes:check`.
