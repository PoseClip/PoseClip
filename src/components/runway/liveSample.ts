import type { ChatMessage } from './LiveChat';

/** A piece sold in the live (design/LiveNow.dc.html `PIECES`). The first three carry the 15% live price. */
export interface LivePiece {
  id: string;
  name: string;
  priceCents: number;
  tone: string;
  stock: number;
}

export const LIVE_HOST = { name: 'Maison Verre', initials: 'MV', sellerId: 'maison-verre', model: '@lena.fits' } as const;

export const LIVE_PIECES: LivePiece[] = [
  { id: 'blazer', name: 'Soft-shoulder blazer', priceCents: 52000, tone: '#E4DDCD', stock: 8 },
  { id: 'trouser', name: 'Pleated wool trouser', priceCents: 34000, tone: '#CFC6B4', stock: 14 },
  { id: 'shirt', name: 'Poplin band-collar shirt', priceCents: 19000, tone: '#F6F4EE', stock: 22 },
  { id: 'coat', name: 'Double-faced wool coat', priceCents: 89000, tone: '#5E3D2B', stock: 3 },
  { id: 'knit', name: 'Cashmere crew', priceCents: 36000, tone: '#BDB6A8', stock: 11 },
  { id: 'loafer', name: 'Square-toe loafer', priceCents: 32500, tone: '#2B2A28', stock: 6 },
];

/** The live price: 15% off during the live, for the first three pieces. */
export const LIVE_DISCOUNT = 0.85;
export const livePriceCents = (p: LivePiece, index: number) => (index < 3 ? Math.round(p.priceCents * LIVE_DISCOUNT) : p.priceCents);

/** Opening chat, in order. */
export const LIVE_CHAT: ChatMessage[] = [
  { id: 'c1', who: 'ava.lune', text: 'that blazer in the walk shot 😍' },
  { id: 'c2', who: 'k_m_88', text: 'what size is Lena wearing?' },
  { id: 'c3', who: 'Maison Verre', text: 'Lena wears S, sized up for the shoulder', host: true },
  { id: 'c4', who: 'mira.s', text: 'will the coat restock?' },
  { id: 'c5', who: 'theo.g', text: 'just bought the trouser 🖤' },
];

/** Messages that arrive one by one while you watch (sample only; the stream will bring real ones). */
export const LIVE_CHAT_LATER: ChatMessage[] = [
  { id: 'c6', who: 'Maison Verre', text: 'Coat restocks in January, three left tonight', host: true },
  { id: 'c7', who: 'juno.k', text: 'is the shirt true to size?' },
  { id: 'c8', who: 'Maison Verre', text: 'Shirt runs a touch long in the body', host: true },
  { id: 'c9', who: 'sol.wears', text: 'loafers 🙏' },
  { id: 'c10', who: 'ren.ito', text: 'the pleats on that trouser though' },
];
