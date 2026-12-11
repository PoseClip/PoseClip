/**
 * Sample data for the live and collab screens (GoLive, LiveHost, LiveSummary,
 * Collabs, BrandCollabs, AngleProofBrief), word for word from their design files.
 * Money is in integer cents; format with formatUSD from @/lib/rules/fees.
 */

export interface LivePiece {
  id: string;
  name: string;
  priceCents: number;
  tone: string;
  stock: number;
}

export const LIVE_PIECES: LivePiece[] = [
  { id: 'blazer', name: 'Soft-shoulder blazer', priceCents: 52000, tone: '#E4DDCD', stock: 8 },
  { id: 'trouser', name: 'Pleated wool trouser', priceCents: 34000, tone: '#CFC6B4', stock: 14 },
  { id: 'shirt', name: 'Poplin band-collar shirt', priceCents: 19000, tone: '#F6F4EE', stock: 22 },
  { id: 'coat', name: 'Double-faced wool coat', priceCents: 89000, tone: '#5E3D2B', stock: 3 },
  { id: 'knit', name: 'Cashmere crew', priceCents: 36000, tone: '#BDB6A8', stock: 11 },
  { id: 'loafer', name: 'Square-toe loafer', priceCents: 32500, tone: '#2B2A28', stock: 6 },
];

/** GoLive's deal options; 'None' reads "No deal". */
export const LIVE_DEALS = ['None', '10%', '15%', '20%'] as const;
export type LiveDeal = (typeof LIVE_DEALS)[number];

/** The host's quick deal on LiveHost ("Start 15% deal"): 15% off the 30-day price. Not a fee. */
export const HOST_DEAL_RATE = 0.15;
/** A live deal runs 10 minutes. */
export const HOST_DEAL_SECONDS = 600;

export interface HostChatLine {
  who: string;
  text: string;
}

export const HOST_CHAT: HostChatLine[] = [
  { who: 'k_m_88', text: 'what size is Noor wearing?' },
  { who: 'mira.s', text: 'will the coat restock?' },
  { who: 'spam.deals.4u', text: 'cheap designer replicas at my link!!' },
  { who: 'lena.fits', text: 'just bought the trouser 🖤' },
];

export const SUMMARY_KPIS: { label: string; value: string; sub: string }[] = [
  { label: 'Peak viewers', value: '1,912', sub: '3,420 watched in total' },
  { label: 'Orders', value: '27', sub: '1.4% of viewers bought' },
  { label: 'Sales', value: '$11,480', sub: 'In 47 minutes' },
  { label: 'New followers', value: '+640', sub: 'Maison Verre: 88.6k' },
  { label: 'Hearts', value: '9.4k', sub: '' },
  { label: 'Questions answered', value: '18', sub: 'Pinned answers: 4' },
];

/** Total sales of the sample live, in cents (the KPI's $11,480). */
export const SUMMARY_SALES_CENTS = 1148000;

export const BEST_SELLERS: { name: string; amountCents: number; sold: string }[] = [
  { name: 'Soft-shoulder blazer', amountCents: 530400, sold: '12 sold' },
  { name: 'Pleated wool trouser', amountCents: 317900, sold: '11 sold' },
  { name: 'Double-faced wool coat', amountCents: 267000, sold: '3 sold, sold out' },
];

export interface CollabBrief {
  brand: string;
  title: string;
  ask: string;
  /** What the brand pays per creator, in cents. The creator's share comes from splitCollab. */
  feeCents: number;
  meta: string;
}

export const COLLAB_BRIEFS: CollabBrief[] = [
  { brand: 'Maison Verre', title: 'Style the soft-shoulder blazer 3 ways', ask: 'One look from six angles plus a 20-second clip. Your styling, your words.', feeCents: 60000, meta: 'Post by Dec 18 · 4 of 10 spots left' },
  { brand: 'Halden', title: 'First-week wear test: square-toe loafer', ask: 'An honest fit review after 7 days. Good or bad, you say what you think.', feeCents: 35000, meta: 'Post by Dec 22 · Piece sent free · 9 of 20 spots left' },
  { brand: 'Lune Atelier', title: 'Holiday party look', ask: 'Any Lune piece in a party look, tagged.', feeCents: 25000, meta: 'Post by Dec 20 · Open to Top creators first' },
];

export const COLLAB_GIFTS: { name: string; meta: string; tone: string }[] = [
  { name: 'Cashmere crew', meta: 'Maison Verre · your size S', tone: '#BDB6A8' },
  { name: 'Pleated wool trouser', meta: 'Maison Verre · your size 28', tone: '#CFC6B4' },
  { name: 'Square-toe loafer', meta: 'Halden · your size 8', tone: '#2B2A28' },
];

/** BrandCollabs: fee per creator and creator counts. */
export const BRAND_FEES_CENTS = [25000, 35000, 60000, 100000];
export const BRAND_CREATOR_COUNTS = [5, 10, 20, 50];

/** AngleProofBrief: pieces, creator counts and the per piece, per creator fee. */
export const PROOF_PIECES = ['Soft-shoulder blazer', 'Pleated trouser', 'Wool overcoat'];
export const PROOF_CREATOR_COUNTS = [3, 6, 12];
export const PROOF_FEE_CENTS = 18000;

/** "02:04" from seconds. */
export const formatClock = (sec: number) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');

/** 0.85 → "85%". */
export const pct = (rate: number) => `${Math.round(rate * 100)}%`;
