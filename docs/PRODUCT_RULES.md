# POSECLIP · Product rules the code must enforce

These rules come from the owner's decisions and the design. Enforce them on the server (Supabase RLS, edge functions), not only in the UI. If a screen and this file disagree, ask the owner before building.

## Accounts, age and safety
- Users must be 16 or older.
- **Users aged 16–17 need verified parent or guardian consent**, following each state's and country's law (`ParentConsent`, `ParentTools`).
  - Parents approve teen orders (`ParentApproval`, `ParentApprove`).
  - With no consent, or questionable consent, the account is blocked. The user appeals with documents (`ConsentAppeal`).
  - Appeal documents are deleted 30 days after the decision unless the law requires keeping them longer.
- Under-18 accounts can only be messaged by people they follow (`MessagePrivacy`, `MessagePrivacyTeen`).
- Staff dashboards record consent information and send requests up for review.
- Pro account verification (`ProVerify`) uses an outside ID-verification partner for the photo ID and selfie video. POSECLIP never stores face data for fit, and the ID is never shown on the profile.
- Fit data is **self-reported only**: height, size worn and fit tags. There is no face or body measurement from photos (biometric-law exposure).

## Waitlist and access (launch)
- After verification, new users see a "maximum capacity" screen and join the waitlist (`Waitlist`).
- When capacity opens, they get an emailed code (`AccessEmail` → `AccessCode`). They set a new password and keep their username (`SetPassword`).
- Each user can then refer 4 people (`Invites`), each with their own code.
  - Codes expire after 14 days.
  - Each code covers 5 people in total.
- Passwords need at least 12 characters.
- Returning logins skip the capacity notice.
- Usernames are unique and chosen at sign-up. Celebrity and artist usernames are reserved for that person.

## Memorial content: private only
- Any look for a memorial, RIP, a death or a celebration of life is **private**. Only the poster can see it.
- It **never** appears in followers' feeds, Search, Occasions, Runway, Highlights or any data feed.
- It can't be shared, promoted, sponsored or earn commission.
- On the pieces screen (`Tag`), ticking "This is for a memorial, RIP or celebration of life" hides the commission and gifted options.
- **Server rule:** keep a look private if its caption or tags mention RIP, a death or a celebration of life, even when the box was left unticked. If one ever appears publicly, make it private.
- `Posting` must then say the look was saved privately.
- The rule is listed in Community Guidelines (rule 12).

## Money
- **Seller Hub:** a flat 20% fee on every sale, on Free and Pro alike.
  - When a creator's look drove the sale, 10% goes to the creator and 10% to POSECLIP.
  - With no creator, POSECLIP keeps the full 20%.
  - Card processing (2.9% + 30¢) is charged to the designer on top.
- **Seller Hub Pro:** $29 a month or $290 a year. The fee stays 20%. Pro adds storefront tools, Size-Run analytics and Runway Week priority. There is a 14-day free trial, one per business.
- **Founding brands:** Pro free for 3 or 6 months, and POSECLIP's 10% share waived for their first 90 days.
- **Paid collabs and brand deals:** creators get a flat 85%, POSECLIP 15%.
- **Creator pay:** per order, released when that order's return window closes (usually 14 to 30 days after delivery). There is no monthly wait and nothing is clawed back.
- No creator guarantees or up-front bonuses.
- New sellers: for the first 30 days, 10% of each payout is held for 30 days to cover returns.
- The "Earns commission" label always shows next to pieces with paid tags and can't be turned off. "Gifted / paid partnership" goes at the top of the caption when ticked.
- Pro checkout finishes on poseclip.com (Stripe), not App Store purchase. Confirm before launch.
- Insider ($5.99 a month or $49 a year) is optional and for later. Browsing and buying never need it.
- Other income lines, with their rates, are in `CANVAS_NOTES.md` ("FIT MONEY" and "Money" notes):
  - sponsored poses
  - sponsored listings
  - in-feed shoppable clips (free accounts only)
  - welcome offers
  - Runway Week
  - Fit Casting, Fit Passport and Fit Lab
  - size-run pre-orders
  - the fit-verified tier
  - Made to Demand
  - resale

## Music and content
- Sounds come only from POSECLIP's licensed library. There is no song search.
- Your own audio must be music you made or have the rights to.
- Clips with other commercial music can't be sponsored, used in brand deals or attached to Seller Hub listings, and may be muted. In the EU, flagged music is muted.
- Sponsored occasion guides are labeled "Presented by".

## Legal placeholders still open
- The EU/UK representative "[name, address]" stays as a placeholder until the owner sends the details.
- Counsel must approve the final legal text, tax forms and deadlines before launch.
- Company details: POSECLIP LLC, 618 East South Street, Suite 500, Orlando, FL 32801, 844-456-9624.
