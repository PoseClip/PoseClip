import { formatUSD } from '@/lib/rules/fees';

/** Sample data from design/Sellers.dc.html and friends (no backend yet). */
export type Period = '7 days' | '30 days' | '90 days';
export const PERIODS: Period[] = ['7 days', '30 days', '90 days'];

export interface Kpi {
  label: string;
  value: string;
  delta: string;
}

export const HUB_DATA: Record<Period, { kpis: Kpi[]; bars: number[]; days: string[] }> = {
  '7 days': {
    kpis: [
      { label: 'Sales', value: formatUSD(3_240_00), delta: '+18% vs last week' },
      { label: 'Orders', value: '11', delta: '+3' },
      { label: 'Tagged looks', value: '214', delta: '+26 new' },
      { label: 'Look → sale', value: '3.2%', delta: '+0.4 pts' },
    ],
    bars: [30, 52, 41, 66, 88, 100, 72],
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  },
  '30 days': {
    kpis: [
      { label: 'Sales', value: formatUSD(12_480_00), delta: '+9% vs prior' },
      { label: 'Orders', value: '38', delta: '+6' },
      { label: 'Tagged looks', value: '214', delta: '+71 new' },
      { label: 'Look → sale', value: '2.9%', delta: '+0.2 pts' },
    ],
    bars: [60, 48, 70, 82, 64, 90, 100],
    days: ['W1', '', 'W2', '', 'W3', '', 'W4'],
  },
  '90 days': {
    kpis: [
      { label: 'Sales', value: formatUSD(31_900_00), delta: '+22% vs prior' },
      { label: 'Orders', value: '104', delta: '+19' },
      { label: 'Tagged looks', value: '214', delta: '+140 new' },
      { label: 'Look → sale', value: '2.6%', delta: '+0.5 pts' },
    ],
    bars: [40, 55, 62, 58, 74, 86, 100],
    days: ['Sep', '', 'Oct', '', '', 'Nov', ''],
  },
};

export const PIECE_ICON = {
  squareToe: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34',
  slingback: 'M8 34 L20 22 Q30 18 40 26 L56 32 V38 H8 Z M14 30 L24 38',
  penny: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M22 28 H34',
};

export interface TopPiece {
  name: string;
  looks: string;
  sales: string;
  units: string;
  icon: string;
}

export const TOP_PIECES: TopPiece[] = [
  { name: 'Square-toe loafer', looks: 'In 214 looks', sales: formatUSD(6_825_00), units: '21 sold', icon: PIECE_ICON.squareToe },
  { name: 'Slingback', looks: 'In 88 looks', sales: formatUSD(3_120_00), units: '12 sold', icon: PIECE_ICON.slingback },
  { name: 'Penny loafer', looks: 'In 61 looks', sales: formatUSD(2_535_00), units: '8 sold', icon: PIECE_ICON.penny },
];

export type OrderStatus = 'To ship' | 'Shipped' | 'Delivered';
export interface HubOrder {
  id: string;
  item: string;
  via: string;
  status: OrderStatus;
}

export const RECENT_ORDERS: HubOrder[] = [
  { id: '#4821', item: 'Square-toe loafer, 38', via: 'noor.wears', status: 'To ship' },
  { id: '#4819', item: 'Slingback, 37', via: 'ava.lune', status: 'Shipped' },
  { id: '#4814', item: 'Penny loafer, 43', via: 'kofi.m', status: 'Delivered' },
];

/** ShopifyImport collections. */
export const SHOPIFY_COLLECTIONS = [
  { name: 'Winter 26', count: 48 },
  { name: 'Core shoes', count: 22 },
  { name: 'Accessories', count: 31 },
  { name: 'Archive sale', count: 17 },
];

export const CARRIERS = ['UPS', 'USPS', 'FedEx', 'DHL'] as const;
export type Carrier = (typeof CARRIERS)[number];
