import 'react-native-url-polyfill/auto';
import { createClient, SupportedStorage } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

/** True when the app is pointed at a real project; otherwise screens run on sample data. */
export const supabaseConfigured = Boolean(url && anonKey);

/**
 * Session storage: the refresh token goes in the Keychain (SecureStore) on
 * device, AsyncStorage on web. SecureStore caps values at 2 KB so large
 * sessions are chunked. During static rendering (no window) there is no
 * storage at all, so reads return null and writes are dropped.
 */
const CHUNK = 1800;
const isServer = typeof window === 'undefined';
const secureStorage: SupportedStorage = {
  async getItem(key) {
    if (isServer) return null;
    if (Platform.OS === 'web') return AsyncStorage.getItem(key);
    const count = Number((await SecureStore.getItemAsync(`${key}.n`)) ?? 0);
    if (!count) return SecureStore.getItemAsync(key);
    let out = '';
    for (let i = 0; i < count; i++) out += (await SecureStore.getItemAsync(`${key}.${i}`)) ?? '';
    return out;
  },
  async setItem(key, value) {
    if (isServer) return;
    if (Platform.OS === 'web') return AsyncStorage.setItem(key, value);
    const old = Number((await SecureStore.getItemAsync(`${key}.n`)) ?? 0);
    if (value.length <= CHUNK) {
      // A short value replacing a chunked one: drop every old chunk so no token fragment is left behind.
      for (let i = 0; i < old; i++) await SecureStore.deleteItemAsync(`${key}.${i}`);
      await SecureStore.deleteItemAsync(`${key}.n`);
      return SecureStore.setItemAsync(key, value);
    }
    const parts = Math.ceil(value.length / CHUNK);
    for (let i = 0; i < parts; i++) await SecureStore.setItemAsync(`${key}.${i}`, value.slice(i * CHUNK, (i + 1) * CHUNK));
    for (let i = parts; i < old; i++) await SecureStore.deleteItemAsync(`${key}.${i}`);
    await SecureStore.setItemAsync(`${key}.n`, String(parts));
    await SecureStore.deleteItemAsync(key);
  },
  async removeItem(key) {
    if (isServer) return;
    if (Platform.OS === 'web') return AsyncStorage.removeItem(key);
    const count = Number((await SecureStore.getItemAsync(`${key}.n`)) ?? 0);
    for (let i = 0; i < count; i++) await SecureStore.deleteItemAsync(`${key}.${i}`);
    await SecureStore.deleteItemAsync(`${key}.n`);
    await SecureStore.deleteItemAsync(key);
  },
};

export const supabase = createClient(url || 'https://placeholder.supabase.co', anonKey || 'placeholder', {
  auth: {
    storage: secureStorage,
    autoRefreshToken: !isServer,
    persistSession: !isServer,
    detectSessionInUrl: false,
  },
});
