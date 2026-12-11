import { SHOE } from './glyphs';

/** Sample storefront: Lune Atelier, Issue 04 (design/Storefront.dc.html). */
export interface StorefrontPage {
  label: string;
  dark?: boolean;
  kicker: string;
  title: string;
  cta: string;
  href: '/Product' | '/Bag' | '/Chat' | '/Notifications';
}

export const STOREFRONT_PAGES: StorefrontPage[] = [
  { label: 'Cover', kicker: 'Storefront', title: 'Lune Atelier · 12 pieces', cta: 'Shop all', href: '/Product' },
  { label: 'The piece', kicker: 'Square-toe loafer', title: '$325 · Cream calf', cta: 'Add to bag', href: '/Bag' },
  { label: 'Worn in', kicker: 'Seen in 214 looks', title: 'Shop it from any look', cta: 'View piece', href: '/Product' },
  { label: 'The maker', kicker: 'Made in Lisbon', title: 'Lune Atelier', cta: 'Message', href: '/Chat' },
  { label: 'Collection', kicker: 'The collection', title: 'From $210', cta: 'Shop all', href: '/Product' },
  { label: 'Heavy rotation', kicker: 'Most worn this month', title: 'The top 4', cta: 'Shop top 4', href: '/Product' },
  { label: 'New releases', kicker: 'Just dropped', title: '2 new pieces', cta: 'Shop new', href: '/Product' },
  { label: 'Coming soon', dark: true, kicker: 'Coming soon', title: 'The Spring mule', cta: 'Remind me', href: '/Notifications' },
  { label: 'Back cover', dark: true, kicker: 'Next issue', title: 'Spring drops in March', cta: 'Notify me', href: '/Notifications' },
];

/** Feature-page sizes: 38 is shown chosen, 40 sold out (dashed). */
export const FEATURE_SIZES = [
  { n: '36', state: 'open' },
  { n: '37', state: 'open' },
  { n: '38', state: 'chosen' },
  { n: '39', state: 'open' },
  { n: '40', state: 'out' },
] as const;

export const WORN_LOOKS = [
  { by: 'noor.wears', jacket: '#E4DDCD', trouser: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7' },
  { by: 'ava.lune', jacket: '#1A1A1A', trouser: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA' },
  { by: 'kofi.m', jacket: '#5E3D2B', trouser: '#3B2C24', skin: '#5A3B2B', bg: '#D6D1C8' },
  { by: 'jules.k', jacket: '#BFD8D2', trouser: '#2A2A2A', skin: '#8A5A3C', bg: '#E2E2DE' },
];

export const COLLECTION = [
  { name: 'Square-toe loafer', rating: '★ 4.9', heat: '3.4k', price: '$325', icon: SHOE.loafer },
  { name: 'Slingback', rating: '★ 4.7', heat: '1.9k', price: '$260', icon: SHOE.slingback },
  { name: 'Penny loafer', rating: '★ 4.8', heat: '1.2k', price: '$315', icon: SHOE.penny },
  { name: 'Ankle boot', rating: '★ 4.6', heat: '980', price: '$410', icon: SHOE.ankleBoot },
  { name: 'Ballet flat', rating: '★ 4.7', heat: '612', price: '$210', icon: SHOE.balletFlat },
  { name: 'Mule', rating: '★ 4.5', heat: '540', price: '$240', icon: SHOE.mule },
];

export const ROTATION = [
  { n: '01', name: 'Square-toe loafer', price: '$325', worn: 214, rating: '4.9', fit: 'True to size', icon: SHOE.loafer, pct: 100, level: 'Hot', flames: 3 },
  { n: '02', name: 'Slingback', price: '$260', worn: 88, rating: '4.7', fit: 'True to size', icon: SHOE.slingback, pct: 41, level: 'Semi-hot', flames: 2 },
  { n: '03', name: 'Penny loafer', price: '$315', worn: 61, rating: '4.8', fit: 'Size up ½', icon: SHOE.penny, pct: 29, level: 'Semi-hot', flames: 2 },
  { n: '04', name: 'Ankle boot', price: '$410', worn: 43, rating: '4.6', fit: 'True to size', icon: SHOE.ankleBoot, pct: 20, level: 'Warm', flames: 1 },
];

export const NEW_DROPS = [
  { name: 'Ballet flat, oxblood', price: '$210', likes: '612', note: 'No reviews yet', icon: SHOE.balletFlat, fill: '#8E2A22' },
  { name: 'Ankle boot, stone', price: '$410', likes: '448', note: '★ 4.6 · 9 reviews', icon: SHOE.ankleBoot, fill: '#BDB6A8' },
];

/** Coming-soon countdown starts at 12 days 4 hours. */
export const COMING_SOON_SECONDS = 12 * 86400 + 4 * 3600;
export const WAITING = { before: '1,204', after: '1,205' };
