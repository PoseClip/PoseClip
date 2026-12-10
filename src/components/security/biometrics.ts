import * as LocalAuthentication from 'expo-local-authentication';

export type BiometricOutcome = 'success' | 'failed' | 'cancelled' | 'fallback' | 'unavailable';

/** True when the phone has Face ID / Touch ID hardware with something enrolled. */
export async function biometricsAvailable(): Promise<boolean> {
  try {
    const hardware = await LocalAuthentication.hasHardwareAsync();
    if (!hardware) return false;
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    if (!types.length) return false;
    return await LocalAuthentication.isEnrolledAsync();
  } catch {
    return false;
  }
}

/**
 * Runs the phone's own Face ID / Touch ID prompt. Never uses the device passcode
 * as a fallback: the designs show POSECLIP's own passcode path instead.
 */
export async function authenticateBiometric(promptMessage: string): Promise<BiometricOutcome> {
  if (!(await biometricsAvailable())) return 'unavailable';
  try {
    const r = await LocalAuthentication.authenticateAsync({ promptMessage, cancelLabel: 'Cancel', fallbackLabel: 'Use passcode', disableDeviceFallback: true });
    if (r.success) return 'success';
    if (r.error === 'user_cancel' || r.error === 'system_cancel' || r.error === 'app_cancel') return 'cancelled';
    if (r.error === 'user_fallback') return 'fallback';
    if (r.error === 'not_available' || r.error === 'not_enrolled' || r.error === 'passcode_not_set') return 'unavailable';
    return 'failed';
  } catch {
    return 'unavailable';
  }
}
