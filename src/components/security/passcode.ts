import * as SecureStore from 'expo-secure-store';
import { session } from '@/state/session';

/**
 * The app passcode lives in the phone's keychain (expo-secure-store); expo-crypto isn't
 * installed, so there is no hash step. Only "a passcode is set" goes into session.appLock.
 */
const KEY = 'poseclip.appLock.passcode';
/** The design's prototype passcode, used until the member sets their own. */
export const PROTOTYPE_PASSCODE = '482916';
export const PASSCODE_LENGTH = 6;
/** Codes the setup screen refuses ("That one's easy to guess"). */
export const WEAK_PASSCODES = ['123456', '000000', '111111', '654321', '121212'];

let memory: string | null = null; // web / Expo Go fallback when the keychain is unavailable

async function keychainAvailable() {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

export async function savePasscode(code: string): Promise<void> {
  if (await keychainAvailable()) {
    try {
      await SecureStore.setItemAsync(KEY, code, { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY });
    } catch {
      memory = code;
    }
  } else memory = code;
  session.set((s) => ({ appLock: { ...s.appLock, passcodeSet: true, enabled: true } }));
}

export async function clearPasscode(): Promise<void> {
  memory = null;
  if (await keychainAvailable()) await SecureStore.deleteItemAsync(KEY).catch(() => undefined);
  session.set((s) => ({ appLock: { ...s.appLock, passcodeSet: false, enabled: s.appLock.biometrics } }));
}

/** The stored passcode, or null when none has been set. */
async function readPasscode(): Promise<string | null> {
  if (await keychainAvailable()) {
    try {
      const v = await SecureStore.getItemAsync(KEY);
      if (v) return v;
    } catch {
      // fall through to memory
    }
  }
  return memory;
}

export async function hasPasscode(): Promise<boolean> {
  return (await readPasscode()) !== null;
}

/** True when `code` matches the saved passcode (or the prototype code before one is saved). */
export async function verifyPasscode(code: string): Promise<boolean> {
  const stored = await readPasscode();
  return code === (stored ?? PROTOTYPE_PASSCODE);
}
