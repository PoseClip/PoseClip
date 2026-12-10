/**
 * Memorial content is private only (docs/PRODUCT_RULES.md).
 * Any look for a memorial, RIP, a death or a celebration of life is private,
 * even when the box on the pieces screen was left unticked. The server applies
 * the same rule (see supabase/migrations). Keep these patterns in step.
 */
const PATTERNS: RegExp[] = [
  /\brip\b/i,
  /\br\.i\.p\.?\b/i,
  /\brest in peace\b/i,
  /\brest in power\b/i,
  /\bin loving memory\b/i,
  /\bin memory of\b/i,
  /\bin memoriam\b/i,
  /\bmemorial\b/i,
  /\bcelebration of life\b/i,
  /\bpassed away\b/i,
  /\bpassed on\b/i,
  /\bpassing of\b/i,
  /\bfuneral\b/i,
  /\bwake for\b/i,
  /\bobituary\b/i,
  /\bgone too soon\b/i,
  /\bforever in our hearts\b/i,
  /\bfly high\b/i,
  /\blong live\b/i,
  /\bsleep well\b/i,
  /\bdeath of\b/i,
  /\bmourn(?:ing)?\b/i,
  /\bgrie(?:f|ving)\b/i,
  /\btribute to\b/i,
  /\bhomegoing\b/i,
  /#rip\w*/i,
  /#restinpeace/i,
  /#inlovingmemory/i,
  /#celebrationoflife/i,
  /#gonetoosoon/i,
];

export interface MemorialInput {
  caption?: string | null;
  tags?: readonly string[] | null;
  /** The "This is for a memorial, RIP or celebration of life" box on the pieces screen. */
  memorialBoxTicked?: boolean;
}

export interface MemorialResult {
  isMemorial: boolean;
  /** 'box' when the user ticked it, 'text' when the caption or tags matched, 'none' otherwise. */
  reason: 'box' | 'text' | 'none';
  matched?: string;
}

/** Detects memorial content in a caption or tags. */
export function detectMemorial(input: MemorialInput): MemorialResult {
  if (input.memorialBoxTicked) return { isMemorial: true, reason: 'box' };
  const text = [input.caption ?? '', ...(input.tags ?? [])].join(' \n ');
  for (const re of PATTERNS) {
    const m = re.exec(text);
    if (m) return { isMemorial: true, reason: 'text', matched: m[0] };
  }
  return { isMemorial: false, reason: 'none' };
}

export type Visibility = 'public' | 'followers' | 'private';

/** Memorial looks are always private; otherwise the requested visibility stands. */
export function enforceVisibility(requested: Visibility, input: MemorialInput): Visibility {
  return detectMemorial(input).isMemorial ? 'private' : requested;
}

/** Memorial looks can't be shared, promoted, sponsored or earn commission. */
export function memorialRestrictions(input: MemorialInput) {
  const memorial = detectMemorial(input).isMemorial;
  return {
    canShare: !memorial,
    canPromote: !memorial,
    canSponsor: !memorial,
    canEarnCommission: !memorial,
    canMarkGifted: !memorial,
    appearsInFeeds: !memorial,
  };
}

/** Copy for the Posting screen. */
export function postingConfirmation(input: MemorialInput): string {
  return detectMemorial(input).isMemorial ? 'Saved privately. Only you can see this look.' : 'Posted. Your look is in your followers’ feeds.';
}
