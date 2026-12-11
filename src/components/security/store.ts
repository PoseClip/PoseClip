import { createStore } from '@/state/createStore';

export type TwoStepMethod = 'Authenticator app' | 'Text message';

/**
 * Sign-in & security settings that aren't part of session.appLock:
 * passkeys on this phone, two-step method, purchase checks, sign-in alerts and
 * which other devices are still signed in. Sample values from design/SecuritySettings.dc.html.
 */
export interface SecurityState {
  /** Passkeys saved on this iPhone. */
  passkeys: number;
  twoStep: TwoStepMethod | null;
  confirmPurchases: boolean;
  emailNewSignIns: boolean;
  /** Device names the member has logged out from this screen. */
  loggedOut: Record<string, boolean>;
}

export const security = createStore<SecurityState>({
  passkeys: 1,
  twoStep: null,
  confirmPurchases: true,
  emailNewSignIns: true,
  loggedOut: {},
});

export const useSecurity = security.use;
