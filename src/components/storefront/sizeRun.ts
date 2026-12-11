/** Size-Run demand sample and flags (design/ProSizeRun.dc.html). */
export interface SizeDemand {
  size: string;
  /** Shoppers who looked for this size in the last 30 days. */
  shoppers: number;
  stock: number;
}

export interface SizeRunPiece {
  name: string;
  sizes: SizeDemand[];
}

const row = (size: string, shoppers: number, stock: number): SizeDemand => ({ size, shoppers, stock });

export const SIZE_RUN_PIECES: SizeRunPiece[] = [
  { name: 'Square-toe loafer', sizes: [row('36', 210, 12), row('37', 480, 9), row('38', 620, 4), row('39', 540, 14), row('40', 260, 11), row('41', 90, 6)] },
  { name: 'Soft-shoulder blazer', sizes: [row('XS', 140, 3), row('S', 390, 8), row('M', 520, 6), row('L', 410, 2), row('XL', 230, 0)] },
  { name: 'Pleated trouser', sizes: [row('24', 120, 5), row('26', 360, 7), row('28', 470, 3), row('30', 300, 9), row('32', 150, 2)] },
];

export type SizeFlag = 'Short' | 'Over' | 'OK';

export interface SizeRunRow extends SizeDemand {
  /** Demand as a share of the busiest size, 0–1. */
  share: number;
  flag: SizeFlag;
}

/** Short: demand over half the peak with under 5 in stock. Over: demand under a quarter of the peak with more than 5 in stock. */
export function sizeRunRows(sizes: SizeDemand[]): SizeRunRow[] {
  const max = Math.max(1, ...sizes.map((r) => r.shoppers));
  return sizes.map((r) => {
    const share = r.shoppers / max;
    const flag: SizeFlag = share > 0.5 && r.stock < 5 ? 'Short' : share < 0.25 && r.stock > 5 ? 'Over' : 'OK';
    return { ...r, share, flag };
  });
}

/** The "Next run:" advice line. */
export function sizeRunAdvice(rows: SizeRunRow[]): string {
  const short = rows.filter((r) => r.flag === 'Short').map((r) => r.size);
  return short.length ? `cut more in ${short.join(', ')}. Demand there is high and stock is under 5.` : 'your stock matches demand. Keep the same run.';
}
