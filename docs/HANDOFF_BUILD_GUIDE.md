# POSECLIP iOS app: build guide for Claude Code

POSECLIP is a fashion app shaped like a full-screen digital magazine.
- Creators post looks shot from six angles and tag each piece with height, size worn and fit.
- Shoppers buy pieces from people built like them.
- Indie designers sell through Seller Hub.

It is a company of its own, POSECLIP LLC (a Monexiom Holdings Inc. company). **Never mix POSECLIP code, assets, colors or copy with Stiqhy, Pliqture or PopGlyph.** Each app is a separate repo and brand.

## Source of truth
- `design/*.dc.html` is the approved design, one file per screen. Each one opens in a browser. Match it at 390 × 844 pt (iPhone 15/16).
  - The markup gives layout, spacing, type and colors.
  - The `<script type="text/x-dc">` block gives the sample data, states and what each tap does.
- `design/canvas.json` lists every board, with its title and the page it's on: App screens, Logo, Staff dashboard or Developer specs.
- `docs/SCREENS.md` / `docs/screens.json` is the inventory. For each screen it lists the file, the kind of board, the screens it links to and the screens that link to it. A link in the design is a route in the app.
- `docs/CANVAS_NOTES.md` holds the designer's notes: money, fees, system sheets, rollout.
- `docs/DESIGN_TOKENS.md` + `docs/tokens.json` hold colors, Jost type, radii, spacing and motion.
- `docs/LAYOUT_AND_HIG.md` covers safe areas, tap targets, spacing and accessibility.
- `docs/PRODUCT_RULES.md` lists the business and safety rules the code must enforce.
- `docs/QA_CHECKLIST.md` is the design QA to run on every built screen.

Images in the design load from `/_blob/<hash>`. These are sample photos and are not included, so use placeholders.

## Stack
- Expo (React Native, TypeScript) with Expo Router. Name routes after the design files, and keep `docs/ROUTES.md` up to date (design file → route).
- Supabase for auth, Postgres, storage and edge functions, with row-level security on every table.
- Stripe Connect for seller and creator payouts.
- `react-native-safe-area-context` for insets.
- `react-native-reanimated` for motion.
- VisionCamera for the six-angle shoot.
- The system share sheet and the photo picker (PHPicker).
- Fonts: Jost 300/400/500/600, via `expo-font`.

## Navigation
- **Tab bar** (dark, 84 pt tall including the 34-pt home-indicator inset):
  - Feed (`Main`)
  - Runway (`Runway`)
  - + shoot (`Capture`)
  - Editorial (`Highlights`)
  - Me (`Profile`)
- **Feed types** along the top: Looks, Runway, Reels, Editorial, Live.
- **Getting started**: `Splash` → `Welcome` → `SignUp` (16 or older; ages 16–17 go to `ParentConsent`) → `Interests` → `Permissions` → feed. During the waitlist: `Waitlist` → `AccessEmail` → `AccessCode` → `SetPassword`.
- **Create**: `Capture` → `Clips` (contact sheet) → `VideoEdit` (overlays such as Outfit of the week and GRWM, text, trim, captions) → `Tag` (the pieces) → `FitTags` → `AddSound` → `Posting`.
- **Pro accounts** (creator, designer, brand, manufacturer, business): `SignUp` → `ProVerify` (ID check, business details, brand proof, authority) → `Interests`. Verification continues while the account is on the waitlist; the badge and brand tools turn on once approved.
- **Shop**: `Product` → `Bag` → `Checkout` → `Confirmed` → `Orders` / `TrackPackage`.

## Build order
1. Tokens, Jost, safe areas, the tab bar and press feedback.
2. Onboarding and auth: sign up, parent approval, waitlist and codes, log in, passkeys, Face ID, two-step.
3. Feed (Pose / Photos / Angles), Look, Angles, Runway, Editorial, Search, profiles.
4. Create: the six-angle shoot, contact sheet, video editor, tagging pieces with fit data, the memorial box, sound, posting.
5. Shop: piece, size guide, Complete the look, bag, checkout, orders, returns, tracking.
6. Seller Hub: setup, verify, storefront, add piece, fulfill, payouts, tax (W-9 / W-8BEN), Pro.
7. Creator money: commission, earnings, payouts timeline, collabs, brand deals, Fit features.
8. Inbox, notifications, settings, privacy, safety, help, legal.
9. App states on every screen (see the Developer specs page).

The staff and security dashboards (`Staff*`, `Sec*`) are a separate web project, not part of the iPhone app. iPhone Duo and 4K boards come after launch. The logo boards and the specs page are reference only.

## Rules that must hold in code
- **Every tappable element has a 44 × 44 pt hit area.** Use `hitSlop` when the visual is smaller.
- **Nothing sits under the Dynamic Island or the Home Indicator.** Read the insets; don't hard-code them.
- **Text is never smaller than 11 pt.**
- **Memorial looks are private only** (RIP, a death, a celebration of life). See `PRODUCT_RULES.md`. Enforce this on the server.
- **Fees are exactly as shown in the design:**
  - a flat 20% Seller Hub fee (10% to the creator who drove the sale, 10% to POSECLIP)
  - collabs pay creators 85%
- **US English. The brand is written POSECLIP** in the UI, as in the design.
- Use the copy exactly as written in the design.

## Done means
A screen is done when it matches its design file side by side, passes `docs/QA_CHECKLIST.md`, every link and button goes where the design says, and it handles the app states.
