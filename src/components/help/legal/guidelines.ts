import type { LegalSection } from '../LegalDocument';

/** design/CommunityGuidelines.dc.html — intro, the twelve numbered rules and the closing section, word for word. */
export const GUIDELINES_INTRO = 'POSECLIP is for showing what you wear and shopping what you love. These rules keep it that way.';

export const GUIDELINES_SECTIONS: LegalSection[] = [
  { id: 'yourself', n: '01', title: 'Be yourself', body: 'Post looks you shot or have permission to post. No fake accounts or pretending to be a brand or person.' },
  { id: 'tag', n: '02', title: 'Tag honestly', body: 'Tag the pieces you’re actually wearing. Don’t tag a brand to borrow its reach.' },
  { id: 'respect', n: '03', title: 'Respect people', body: 'No harassment, bullying, hate, threats or comments on someone’s body. Critique the outfit, never the person.' },
  { id: 'clothed', n: '04', title: 'Keep it clothed', body: 'No nudity or sexual content. Underwear and swimwear looks are fine when shot as fashion.' },
  { id: 'real', n: '05', title: 'Real pieces only', body: 'No counterfeits, replicas or “inspired by” pieces sold under a brand’s name.' },
  { id: 'fair', n: '06', title: 'Sell fairly', body: 'Describe pieces truthfully, ship what you sold, and honor your return policy.' },
  { id: 'privacy', n: '07', title: 'Protect privacy', body: 'Don’t post other people’s personal details or photos of them without consent.' },
  { id: 'age', n: '08', title: 'Over 16', body: 'You must be 16 or older to use POSECLIP.' },
  {
    id: 'paid',
    n: '09',
    title: 'Say when you’re paid',
    body: 'If a brand pays you commission, gifts you a piece or pays you to post, make it clear. POSECLIP labels looks with paid tags as “Earns commission”; mark gifts and paid posts yourself when you tag.',
  },
  {
    id: 'claims',
    n: '10',
    title: 'No money or medical claims',
    body: 'Don’t promote investments, crypto, get-rich schemes or loans, and don’t claim a piece treats, cures or prevents a health condition. Claims about a product must be true and backed up.',
  },
  {
    id: 'reviews',
    n: '11',
    title: 'Honest reviews and fair giveaways',
    body: 'Review what you bought, good or bad. Don’t write, buy or trade fake reviews, and sellers can’t pressure or reward people for good ones. Giveaways need official rules, no purchase required, and must say who’s running them. POSECLIP doesn’t run sweepstakes.',
  },
  {
    id: 'memorials',
    n: '12',
    title: 'Memorials stay private',
    body: 'Looks for a memorial, RIP, a death or a celebration of life are private, so only you can see them. They never appear in feeds, Search, Occasions, Runway or Highlights, and they can’t be shared, promoted, sponsored or earn commission. If one shows up publicly, we make it private.',
  },
];

export const GUIDELINES_CLOSING = {
  title: 'When rules are broken',
  body: 'We remove the post and send you a notice saying which rule and why. Repeated or serious breaks can limit or close an account. You can appeal any decision.',
} as const;
