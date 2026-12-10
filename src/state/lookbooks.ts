import { createStore } from './createStore';

export interface Lookbook {
  id: string;
  name: string;
  count: number;
  tone: string;
  privateOnly: boolean;
}

interface LookbookState {
  books: Lookbook[];
  /** lookId → book ids */
  saved: Record<string, string[]>;
}

/** Sample lookbooks from the feed design (Main.dc.html LB_BOOKS). */
export const lookbooks = createStore<LookbookState>({
  books: [
    { id: 'winter', name: 'Winter tailoring', count: 24, tone: '#E4DDCD', privateOnly: false },
    { id: 'brown', name: 'Brown on brown', count: 11, tone: '#D6D1C8', privateOnly: false },
    { id: 'wedding', name: 'Wedding guest', count: 6, tone: '#CBCBC7', privateOnly: false },
    { id: 'wishlist', name: 'Wishlist', count: 38, tone: '#2B2A28', privateOnly: true },
  ],
  saved: {},
});

export const useLookbooks = lookbooks.use;

export const lookbookActions = {
  toggle(lookId: string, bookId: string) {
    lookbooks.set((s) => {
      const cur = s.saved[lookId] ?? [];
      const next = cur.includes(bookId) ? cur.filter((b) => b !== bookId) : [...cur, bookId];
      return { saved: { ...s.saved, [lookId]: next } };
    });
  },
  create(name: string, privateOnly: boolean): Lookbook {
    const book = { id: `lb-${Date.now()}`, name, count: 0, tone: '#F2F1EE', privateOnly };
    lookbooks.set((s) => ({ books: [...s.books, book] }));
    return book;
  },
};
