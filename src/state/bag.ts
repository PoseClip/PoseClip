import { createStore } from './createStore';

export interface BagItem {
  id: string;
  pieceId: string;
  brand: string;
  name: string;
  priceCents: number;
  size: string;
  /** Color name the buyer picked ("Cream"); the bag prints "Cream · S". */
  color?: string;
  qty: number;
  /** Creator whose look drove this add (for the 10% commission). */
  attributedCreator?: string | null;
  sellerId: string;
  /** Under-18 orders go to a parent for approval. */
}

interface BagState {
  items: BagItem[];
}

export const bag = createStore<BagState>({ items: [] });

export const useBag = bag.use;

export const bagActions = {
  add(item: Omit<BagItem, 'id' | 'qty'> & { qty?: number }) {
    bag.set((s) => {
      const existing = s.items.find((i) => i.pieceId === item.pieceId && i.size === item.size && i.color === item.color);
      if (existing) return { items: s.items.map((i) => (i === existing ? { ...i, qty: i.qty + (item.qty ?? 1) } : i)) };
      return { items: [...s.items, { ...item, id: `${item.pieceId}-${item.size}-${Date.now()}`, qty: item.qty ?? 1 }] };
    });
  },
  remove(id: string) {
    bag.set((s) => ({ items: s.items.filter((i) => i.id !== id) }));
  },
  setQty(id: string, qty: number) {
    bag.set((s) => ({ items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => (i.id === id ? { ...i, qty } : i)) }));
  },
  clear() {
    bag.set({ items: [] });
  },
  subtotalCents(items: BagItem[]) {
    return items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
  },
};
