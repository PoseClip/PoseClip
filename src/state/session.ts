import { createStore } from './createStore';
import type { AgeBand, Region, Role } from '@/lib/rules/account';

export type AccessState = 'guest' | 'waitlist' | 'member';
export type Plan = 'Free' | 'Pro';

export interface SessionState {
  access: AccessState;
  userId: string | null;
  username: string;
  displayName: string;
  role: Role;
  ageBand: AgeBand;
  region: Region;
  plan: Plan;
  /** Pro verification state for creator/designer/brand/manufacturer/business accounts. */
  proStatus: 'none' | 'In review' | 'Approved';
  parentConsent: 'n/a' | 'pending' | 'approved' | 'blocked';
  appLock: { enabled: boolean; passcodeSet: boolean; biometrics: boolean };
  onboardingDone: boolean;
}

export const session = createStore<SessionState>({
  access: 'guest',
  userId: null,
  username: 'noor.wears',
  displayName: 'Noor Williams',
  role: 'Stylist',
  ageBand: '18+',
  region: 'us',
  plan: 'Free',
  proStatus: 'none',
  parentConsent: 'n/a',
  appLock: { enabled: false, passcodeSet: false, biometrics: false },
  onboardingDone: false,
});

export const useSession = session.use;
