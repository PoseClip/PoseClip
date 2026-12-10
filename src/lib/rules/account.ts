/** Account, age, access and safety rules (docs/PRODUCT_RULES.md). */

export const MIN_AGE = 16;
export const ADULT_AGE = 18;
export const PASSWORD_MIN_LENGTH = 12;
export const USERNAME_PATTERN = /^[a-z0-9._]{3,24}$/;
export const INVITES_PER_USER = 4;
export const INVITE_CODE_DAYS = 14;
export const INVITE_CODE_SEATS = 5;
export const ATTRIBUTION_DAYS = 30; // commission attribution: 30 days, last look viewed
export const APPEAL_DOCS_RETENTION_DAYS = 30;
export const TAKE_IT_DOWN_HOURS = 48;

/** Reserved handles: the brand, sister apps that must never mix, staff words, and celebrity/artist names held for that person. */
export const RESERVED_USERNAMES = new Set(['poseclip', 'stiqhy', 'pliqture', 'popglyph', 'admin', 'support', 'help', 'official', 'staff', 'security', 'legal', 'avamonroe', 'lumenquartet', 'thecrownband', 'djsolaris']);

export type AgeBand = 'under16' | '16-17' | '18+';

export function ageOn(birthday: Date, on: Date = new Date()): number {
  let age = on.getFullYear() - birthday.getFullYear();
  const m = on.getMonth() - birthday.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < birthday.getDate())) age -= 1;
  return age;
}

export function ageBand(birthday: Date, on: Date = new Date()): AgeBand {
  const a = ageOn(birthday, on);
  if (a < MIN_AGE) return 'under16';
  if (a < ADULT_AGE) return '16-17';
  return '18+';
}

/** Parses the "MM / DD / YYYY" field. Returns null when incomplete or invalid. */
export function parseBirthday(input: string): Date | null {
  const digits = input.replace(/\D/g, '');
  if (digits.length !== 8) return null;
  const mm = Number(digits.slice(0, 2));
  const dd = Number(digits.slice(2, 4));
  const yyyy = Number(digits.slice(4));
  const d = new Date(yyyy, mm - 1, dd);
  if (d.getFullYear() !== yyyy || d.getMonth() !== mm - 1 || d.getDate() !== dd) return null;
  return d;
}

export type Role = 'Stylist' | 'Creator' | 'Designer' | 'Brand' | 'Manufacturer' | 'Business';
export const ROLES: Role[] = ['Stylist', 'Creator', 'Designer', 'Brand', 'Manufacturer', 'Business'];
/** Pro accounts verify (ProVerify). Stylist is the only role open to 16–17s. */
export const isProRole = (r: Role) => r !== 'Stylist';
export const roleAllowedForBand = (r: Role, band: AgeBand) => band === '18+' || r === 'Stylist';

export type SignUpNext = 'blocked' | 'ParentConsent' | 'ProVerify' | 'PrivacyChoices' | 'Interests';

/** Where SignUp continues (design/SignUp.dc.html `nextHref`). */
export function signUpNext(band: AgeBand, role: Role, region: Region): SignUpNext {
  if (band === 'under16') return 'blocked';
  if (band === '16-17') return 'ParentConsent';
  if (isProRole(role)) return 'ProVerify';
  return region === 'us' ? 'Interests' : 'PrivacyChoices';
}

export type Region = 'us' | 'ca' | 'uk' | 'eu';
export const REGIONS: { key: Region; label: string }[] = [
  { key: 'us', label: 'US' },
  { key: 'ca', label: 'Canada' },
  { key: 'uk', label: 'UK' },
  { key: 'eu', label: 'EU' },
];
/** Outside the US users choose privacy settings; EU/UK get withdrawal rights and muted flagged music. */
export const needsPrivacyChoices = (r: Region) => r !== 'us';
export const hasWithdrawalRight = (r: Region) => r === 'eu' || r === 'uk';

export type UsernameCheck = { ok: true; handle: string } | { ok: false; handle: string; reason: 'empty' | 'format' | 'reserved' | 'taken' };

export function normalizeUsername(raw: string): string {
  return raw.replace(/\s/g, '').replace(/^@/, '').toLowerCase();
}

/** Usernames are unique, 3–24 letters, numbers, dots or underscores; celebrity/artist names are reserved. */
export function checkUsername(raw: string, taken: Iterable<string> = []): UsernameCheck {
  const handle = normalizeUsername(raw);
  if (!handle) return { ok: false, handle, reason: 'empty' };
  if (!USERNAME_PATTERN.test(handle)) return { ok: false, handle, reason: 'format' };
  if (RESERVED_USERNAMES.has(handle)) return { ok: false, handle, reason: 'reserved' };
  for (const t of taken) if (normalizeUsername(t) === handle) return { ok: false, handle, reason: 'taken' };
  return { ok: true, handle };
}

/** Copy from the design's SignUp screen for each username state. */
export function usernameMessage(c: UsernameCheck): string {
  if (c.ok) return `@${c.handle} is available`;
  switch (c.reason) {
    case 'empty':
      return 'Usernames are unique: 3–24 letters, numbers, dots or underscores.';
    case 'format':
      return 'Use 3–24 letters, numbers, dots or underscores.';
    case 'reserved':
      return `@${c.handle} is reserved for a verified creator, designer, brand or public figure. If that’s you, verify to claim it.`;
    case 'taken':
      return `@${c.handle} is taken. Try another, like @${c.handle}.style`;
  }
}

export interface PasswordCheck {
  ok: boolean;
  length: boolean;
  /** Extra strength hints; only length is required. */
  mixed: boolean;
  number: boolean;
}

/** Passwords need at least 12 characters. */
export function checkPassword(pw: string): PasswordCheck {
  const length = pw.length >= PASSWORD_MIN_LENGTH;
  return { ok: length, length, mixed: /[a-z]/.test(pw) && /[A-Z]/.test(pw), number: /\d/.test(pw) };
}

export interface InviteCode {
  code: string;
  createdAt: Date;
  /** People who have used it so far. */
  used: number;
}

export const inviteExpiresAt = (createdAt: Date) => new Date(createdAt.getTime() + INVITE_CODE_DAYS * 86_400_000);

/** Each code covers 5 people in total and expires after 14 days. */
export function inviteStatus(c: InviteCode, now: Date = new Date()) {
  const expiresAt = inviteExpiresAt(c.createdAt);
  const expired = now >= expiresAt;
  const seatsLeft = Math.max(0, INVITE_CODE_SEATS - c.used);
  return { expired, seatsLeft, expiresAt, usable: !expired && seatsLeft > 0 };
}

/** A 6-character code from an unambiguous alphabet (no 0/O, 1/I). */
export function generateInviteCode(random: () => number = Math.random): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += alphabet[Math.floor(random() * alphabet.length)];
  return out;
}

/** Under-18 accounts can only be messaged by people they follow. */
export function canMessage(params: { recipientBand: AgeBand; recipientFollowsSender: boolean; recipientSetting: 'everyone' | 'following' | 'nobody'; blocked: boolean }) {
  if (params.blocked) return false;
  if (params.recipientBand !== '18+') return params.recipientFollowsSender;
  if (params.recipientSetting === 'nobody') return false;
  if (params.recipientSetting === 'following') return params.recipientFollowsSender;
  return true;
}

/** Commission attribution: 30 days, last look viewed. */
export function attributedCreator(views: { creatorId: string; viewedAt: Date }[], purchasedAt: Date): string | null {
  const windowStart = purchasedAt.getTime() - ATTRIBUTION_DAYS * 86_400_000;
  const eligible = views.filter((v) => v.viewedAt.getTime() >= windowStart && v.viewedAt.getTime() <= purchasedAt.getTime());
  if (!eligible.length) return null;
  eligible.sort((a, b) => b.viewedAt.getTime() - a.viewedAt.getTime());
  return eligible[0].creatorId;
}

/** Selling is 18+. */
export const canSell = (band: AgeBand) => band === '18+';
