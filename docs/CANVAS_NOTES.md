# POSECLIP · Notes from the design canvas

These are the designer notes placed on the canvas next to the screens. Section titles come first, then notes.

## Sections
- Account & safety — log in, permissions, settings, report, delete account
- Delivery tracking & drop alerts
- Coach marks — first-run tips
- Create — shoot, pick, credit
- POSECLIP — the feed, a full-screen digital magazine
- POSECLIP — logo
- Money — creator credit, wallet, seller payouts
- Profiles & discovery
- Seller Hub Pro — $29 a month or $290 a year, same 20% fee, 14-day free trial
- Inbox, unfollow & block
- Security operations — alerts, incidents, vulnerabilities, access, fraud and privacy
- Sign-in & security — passkeys, Face ID, passcode, two-step
- Sellers, storefront & verification
- Shop — piece, reviews, bag, confirmed
- Checkout, orders, selling, drops & posting
- Developer specs — reference sheets, not app screens
- POSECLIP Staff — the private web dashboard for moderation, sellers, orders and editorial
- Getting started — splash, welcome, sign up, interests
- Help, FAQ, contact & terms
- Trust & safety, follows, returns & seller shipping
- Hard to copy — Angle Proof, Fit Twins, Fit Score, Made to Demand, Wearing it to…, resale
- Fit data, per-order pay, small labels
- iPhone Duo · outer display (closed) and inner display (open) · tabs move to a rail when open
- 4K display · 3840×2160 (1920×1080 pt at @2x) · Apple TV, AirPlay and external screens · content kept inside the TV safe area
- Fit money · sponsored poses, Fit Casting, Fit Passport, Fit Lab, fit-verified commission, Seller Hub fee, size-run pre-orders

## Notes

> Final logo: Angle-Clip.
> Now live in the app — animated on the splash, at rest in the feed masthead, welcome, editorial and screen headers.

> Built into the phone, not missing:
> • Share buttons (feed, chat, video reviews, Posting) open the phone's own share sheet (iOS share sheet / Android sharesheet).
> • Upload and add-photo buttons open the phone's own photo picker or camera (PHPicker on iOS, Photo Picker on Android).
> • Flip camera on the capture screen switches front and back cameras with the phone's own camera API (VisionCamera device switch). No extra screen.
> No POSECLIP screens are needed for these.
> Checkout has a Payment result prop: set it to Declined to reach the card-declined screen.

> Numbers: Every seller pays a flat 20% Seller Hub fee on each sale, on Free and Pro alike. When a creator’s look drove the sale, 10% goes to the creator and 10% to POSECLIP; with no creator, POSECLIP keeps the 20%. Card processing (2.9% + 30¢) is charged on top. Pro is $29/mo or $290/yr for storefront tools, Size-Run analytics and Runway Week priority. Founding brands: Pro free (3 or 6 months) and POSECLIP’s 10% share waived for their first 90 days.
> Gated screens have a Plan prop (Free / Pro) to preview both states. Founding offer has a Months prop (3 or 6).
> Insider is optional, for later: $5.99/mo or $49/yr, free return shipping once a month; browsing and buying never need it.
> Plan & billing has a Billing state prop: set it to Payment failed to see the banner that opens the payment-failed screen. Pro checkout finishes on poseclip.com (Stripe), not App Store purchase: developer to confirm.

> Security lead only. Reached from Security in the staff sidebar.
> IPs and emails are example ranges. Legal deadlines are placeholders to confirm with a lawyer.
> Also here: Sensitive data (who viewed tax IDs, birth dates and bank details, with second-person approval) and Account monitoring (risky sign-ins for customers and staff). Legal and Creator tax are in the staff sidebar, run by legal & finance.

> The angle ring spec shows how the six-angle mark is drawn and where it appears (feed, Look, Angles). The coach mark rules say when tips show, how they are dismissed and how tours link to the real screens. Neither is a screen a user visits, so they live here instead of the App screens page.
> App states shows loading and empty versions of existing screens: feed loading, no looks yet, empty bag, no orders, no search results, nothing saved.
> Commission rules covers attribution (30 days, last look viewed), self-dealing blocks, pending credit, cash-out, tax forms and disclosure.
> Compliance matrix lists each US law, whether it applies, how POSECLIP complies and which screens show it.
> Contact directory lists every POSECLIP email address, its owner, where the app shows it, and the email setup (SPF, DKIM, DMARC, security.txt, DMCA agent).

> Web only, staff sign in with a passkey.
> Every action notifies the person affected and is written to the audit log. Closing accounts and resetting two-step need a second approver.

> Money: brands pay for Angle Proof shoots (creators keep 85%). Fit Twins lowers returns, so brands pay higher commission. Fit Score raises the creator split on collab fees and brand-paid reviews from 85% to up to 90%. Made to Demand: 10% fee on funded drops, nobody is charged if it doesn’t fund. Sponsored occasion guides are labelled “Presented by”. Resale: 10% fee each time, original creator credited.

> Fit data is the product: creators tag height, size worn and fit on every look, shoppers filter by people built like them, and sellers see a fit report. Fewer fit returns is why brands pay higher rates.
> Creators are paid per order, the day its return window closes: no monthly wait, nothing clawed back.
> On Seller Hub sales the designer pays 20%: when a creator drove the sale, the creator gets 10% and PoseClip 10%.
> Small labels: Seller Hub, a featured drop slot in their first 90 days, Runway Week, Made to Demand.

> FIT MONEY · HOW EACH LINE EARNS
> Sponsored poses: brands pay per click; only shows if the item is in the shopper’s size and the creator matches their build. Model: 1.5 clicks a month per user at 90¢.
> Sponsored listings: labeled items in search and people-built-like-me results, per click. Amazon’s Clothing, Shoes and Jewelry had the cheapest cost per click at $0.55. Model: 1.2 clicks a month at $0.55.
> In-feed shoppable clips: one labeled clip between creator clips, free accounts only. Model: 60 ads a month at $5 per 1,000.
> Brand-funded welcome offers: brand pays for a first-order discount and pays PoseClip per claim.
> Big-brand affiliate (e.g. Ralph Lauren, Nordstrom): commission after returns; creators 85%, PoseClip 15%. Model: 4% buy about $110.
> Fit widget: brands pay to show “how it fits people built like you” on their own sites.
> Featured drops and Runway Week: flat fees.
> Runway Week: brands and designers pay for a slot; creators of every height and size walk each collection; every look shoppable.
> Fit Casting: brand asks for fit clips by build; PoseClip takes 25%.
> Fit Passport: “Sign in with PoseClip Fit” on brand sites; brand pays per checkout that uses it; shopper chooses when to share.
> Fit Lab: brand pays per panel for fit answers from opted-in creators before production. Replaces insight reports.
> Seller Hub: indie designers pay 20%; if a creator drove the sale, creator 10% and PoseClip 10%. Model: 2% of users buy about $90.
> Size-run pre-orders: PoseClip takes 15%.
> Fit-verified tier: brands pay 25% instead of 20% on fit-matched orders; creators 85%, PoseClip 15%.
> Creator brand deals: PoseClip takes 15% (Collabs).
