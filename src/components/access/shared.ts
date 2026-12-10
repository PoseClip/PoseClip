import { Platform } from 'react-native';
import { generateInviteCode } from '@/lib/rules/account';

/** Green the access designs use for "done" and "open" states (#2E6B3A). */
export const accessGreen = '#2E6B3A';

/** ui-monospace from the design: Menlo on iOS, the platform monospace elsewhere. */
export const monoFamily = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) as string;

/** The design's masked recipient address. */
export const MASKED_EMAIL = 'n•••@example.com';

/** An invite target: an email or a phone number with at least 10 digits (design `ok(v)`). */
export const isContact = (v: string) => /.+@.+\..+/.test(v) || v.replace(/[^0-9]/g, '').length >= 10;

/** Referral codes look like PC-R-8F2K (AccessCode accepts `^[A-Z]{2}-R-[A-Z0-9]{4}$`); the 4 characters come from the rules alphabet. */
export const referralCode = () => `PC-R-${generateInviteCode().slice(0, 4)}`;

/** Uppercases and strips anything a code can't contain. */
export const normalizeCode = (raw: string) => raw.toUpperCase().replace(/[^A-Z0-9-]/g, '');

export type CodeKind = 'waitlist' | 'referral' | 'full' | 'bad' | 'empty';

/** Which kind of code was typed (design/AccessCode.dc.html). `PC-R-FULL` stands in for a code at its 5-person limit. */
export function classifyCode(code: string): CodeKind {
  if (code === 'PC-R-FULL') return 'full';
  if (/^[A-Z]{2}-R-[A-Z0-9]{4}$/.test(code)) return 'referral';
  if (/^[A-Z]{2}-[A-Z0-9]{4}-[A-Z0-9]{2}$/.test(code)) return 'waitlist';
  return code.length > 3 ? 'bad' : 'empty';
}
