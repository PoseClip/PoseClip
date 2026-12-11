import type { LegalSection } from '../LegalDocument';

/** design/Terms.dc.html — header meta and the section list (`S`), word for word. */
export const TERMS_UPDATED = 'Last updated Dec 4, 2026';
export const TERMS_INTRO = 'The plain-language version comes first in each section. The full legal text sits underneath it.';
export const TERMS_FULL_TEXT_PLACEHOLDER = (title: string) => `[Full legal text for “${title}” to be supplied by POSECLIP’s counsel.]`;
export const TERMS_FOOTER =
  'These terms are an agreement between you and POSECLIP LLC, a Monexiom Holdings Inc. company, 618 East South Street, Suite 500, Orlando, FL 32801. Phone 844-456-9624. The legal notices, copyright notices, Community guidelines and Privacy policy below are also part of these terms.';

export const TERMS_SECTIONS: LegalSection[] = [
  { id: 'account', title: 'Your account', short: 'You need to be 16 or older. Keep your login safe; you are responsible for what happens on your account.' },
  { id: 'content', title: 'Your looks & content', short: 'You own the photos and clips you post. You give POSECLIP permission to show them in the app so others can see and shop them.' },
  {
    id: 'music',
    title: 'Music',
    short:
      'Sounds you add come only from POSECLIP’s licensed library; there’s no search for any song. Any other music in your clip must be yours or licensed by you, and you cover our costs if it isn’t. Clips with other commercial music can’t be sponsored, used in brand deals or attached to Seller Hub listings, and may be muted. In the EU, flagged music is muted.',
  },
  { id: 'tagging', title: 'Tagging pieces', short: 'Tag what you are actually wearing. Verified designers can confirm or remove tags on their pieces.' },
  {
    id: 'buying',
    title: 'Buying & selling',
    short:
      'Sellers ship orders and set their own return policies. POSECLIP processes payment and shows each policy before you buy. The Seller Hub fee is 20% of each sale, on Free and on Seller Hub Pro. Card processing (about 2.9% + 30¢ per order) is charged to the seller on top of the fee, as on most marketplaces. When a creator’s look made the sale, 10% goes to that creator and 10% to POSECLIP; when a shopper found the piece through search or browsing, there’s no creator to pay and POSECLIP keeps the full 20%.',
  },
  {
    id: 'fit',
    title: 'Fit, size, color & prices',
    short:
      'Fit matches, size suggestions, Fit Twins, Fit-verified badges and reviews are guides, not guarantees. Fit, size and color can still vary, and colors on screen may differ from the real piece. Sellers set and can change their prices until you check out. To the extent the law allows, POSECLIP isn’t liable for how a piece fits or looks or for a seller’s pricing; returns follow the seller’s policy shown before you buy, and nothing here limits your rights under consumer law.',
  },
  { id: 'credit', title: 'Creator credit', short: 'When a sale comes from a look you tagged, you may earn a share. On Seller Hub sales you get 10% of each sale your look made, and it’s shown in your account.' },
  {
    id: 'brand-paid',
    title: 'Brand-paid fit content & reviews',
    short:
      'When a brand pays you for fit content, a review or a paid collab, you get 85% of what the brand pays and POSECLIP keeps 15%. Collab fees are held before you post and paid within 72 hours of your post going live. Paid content is always labeled “Paid partnership”, and a paid review must say so. A brand can’t tell you what to say or ask you to hide anything negative.',
  },
  {
    id: 'payouts',
    title: 'Creator payouts',
    short:
      'Earnings lock once the order’s return window closes. We pay each order on the day its return window closes, to your bank the next business day. Instant transfer to a debit card costs 1.5%, and is free for Top creators (at least $10,000 in sales driven over 90 days, under 20% returned, no policy strikes). There is no minimum. Because returns are settled before release, we don’t take back commission after we’ve paid you. On Seller Hub sales you keep 100% of the seller’s commission rate.',
  },
  {
    id: 'poseclip-credit',
    title: 'POSECLIP credit',
    short:
      'Credit never expires and has no fees. In California, if your credit balance is under $15, we’ll pay it to you in cash when you ask (Cal. Civ. Code § 1749.5, from April 1, 2026). Promotional credit we give you for free isn’t covered and can’t be cashed out.',
  },
  { id: 'community', title: 'Community rules', short: 'No harassment, impersonation, counterfeits or stolen photos. You can block or report anyone at any time.' },
  { id: 'ending', title: 'Ending your account', short: 'You can delete your account whenever you like. We may suspend accounts that break these rules.' },
  { id: 'reviews', title: 'Reviews', short: 'You can post honest reviews, good or bad. Nothing in these terms limits that or penalizes you for it, and sellers can’t remove or punish an honest review.' },
  { id: 'messages', title: 'Messages from us', short: 'Marketing emails and texts are optional: unsubscribe from any email, or reply STOP to any text. Account and order messages are always sent.' },
];
