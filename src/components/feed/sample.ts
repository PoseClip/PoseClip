import { detectMemorial } from '@/lib/rules/memorial';
import type { FeedLook } from './types';

/**
 * Sample looks from the feed designs (Main, Look, Angles .dc.html), used until
 * the feed loads from Supabase. Memorial looks never appear in feeds, so the
 * list is filtered through `detectMemorial` here as it will be for live data.
 */
const LOOKS: FeedLook[] = [
  {
    id: 'look-01',
    number: 'Look 01',
    title: 'Cream\nTailoring',
    creator: { handle: 'noor.wears', initials: 'NW', href: '/Profile', role: 'stylist' },
    caption: 'Soft shoulders, one color head to toe. Blazer and trouser by @maisonverre.',
    mentions: [{ handle: '@maisonverre', href: '/Designer' }],
    chips: [
      { label: 'Blazer $520', href: '/Product' },
      { label: 'Trouser $340', href: '/Product' },
      { label: '+2', href: '/Product' },
    ],
    summary: '4 pieces · $1,280',
    likes: 12400,
    comments: 312,
    quote: '“Ease, not oversize. The shoulder does the talking.”',
    jacket: '#E4DDCD',
    shirt: '#F6F4EE',
    trouser: '#E4DDCD',
    skin: '#5A3B2B',
    angle: 'Front',
    pieces: [
      {
        id: 'top',
        cat: 'Tank',
        brand: 'Ondine Studio',
        item: 'Sheer knit tank',
        price: '$95',
        priceCents: 9500,
        worn: 'Noor wears S · runs small',
        fabric: 'Fine-gauge cotton',
        designer: '@ondine.studio',
        looks: 'In 97 looks',
        icon: 'M24 6 L28 6 Q32 12 36 6 L40 6 L40 14 Q44 18 44 24 L44 44 L20 44 L20 24 Q20 18 24 14 Z',
        box: [176, 226, 40, 60],
        paid: false,
        sellerId: 'ondine-studio',
      },
      {
        id: 'blazer',
        cat: 'Blazer',
        brand: 'Maison Verre',
        item: 'Soft-shoulder blazer',
        price: '$520',
        priceCents: 52000,
        worn: 'Noor wears S · sized up for the shoulder',
        fabric: '100% virgin wool',
        designer: '@maisonverre',
        looks: 'In 412 looks',
        icon: 'M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z M32 13 L32 44',
        box: [140, 292, 112, 96],
        paid: true,
        sellerId: 'maison-verre',
      },
      {
        id: 'trouser',
        cat: 'Trousers',
        brand: 'Maison Verre',
        item: 'Pleated trouser',
        price: '$340',
        priceCents: 34000,
        worn: 'Noor wears 28 · true to size',
        fabric: 'Wool twill',
        designer: '@maisonverre',
        looks: 'In 391 looks',
        icon: 'M20 6 H44 L48 44 H38 L32 18 L26 44 H16 Z',
        box: [158, 400, 76, 158],
        paid: true,
        sellerId: 'maison-verre',
      },
      {
        id: 'shoe',
        cat: 'Loafers',
        brand: 'Lune Atelier',
        item: 'Square-toe loafer',
        price: '$325',
        priceCents: 32500,
        worn: 'Noor wears 38 · true to size',
        fabric: 'Calf leather',
        designer: '@lune.atelier',
        looks: 'In 214 looks',
        icon: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34',
        box: [150, 562, 92, 44],
        paid: false,
        sellerId: 'lune-atelier',
      },
    ],
    crops: [
      { n: '01', detail: 'Collar & lapel', brand: 'Maison Verre', item: 'Soft-shoulder blazer', price: '$520', origin: '50% 20%', scale: 2.6, height: 380, span: 2, href: '/Product' },
      { n: '02', detail: 'Pleat & drape', brand: 'Maison Verre', item: 'Pleated trouser', price: '$340', origin: '50% 66%', scale: 2.4, height: 250, span: 1, href: '/Product' },
      { n: '03', detail: 'The shoe', brand: 'Lune Atelier', item: 'Square-toe loafer', price: '$325', origin: '50% 97%', scale: 3.2, height: 250, span: 1, href: '/Product' },
    ],
    tags: ['#tailoring', '#cream'],
  },
];

/** Looks allowed in a feed: anything memorial is private only and filtered out. */
export const feedVisible = (looks: FeedLook[]) => looks.filter((l) => !detectMemorial({ caption: l.caption, tags: l.tags }).isMemorial);

export const SAMPLE_LOOKS: FeedLook[] = feedVisible(LOOKS);

/** The design's issue line. */
export const SAMPLE_ISSUE = 'Issue 47 · The Winter Tailoring Issue';
