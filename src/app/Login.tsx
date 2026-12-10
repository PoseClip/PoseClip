import React, { useState } from 'react';
import { Linking, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Header, Button, Field, Press, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { supabase, supabaseConfigured } from '@/lib/supabase';

/**
 * Start 4 · Log in (design/Login.dc.html).
 * Passkey (Face ID), Apple, Google, or an emailed sign-in link that works for 15 minutes.
 */
export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('noor@studio.co');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (supabaseConfigured && email.includes('@')) await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: 'poseclip://Main' } });
    } finally {
      setBusy(false);
      setSent(true);
    }
  };

  return (
    <Screen>
      <Header backHref="/Welcome" />
      {!sent ? (
        <ScreenScroll form bottomBar={44 + Math.max(insets.bottom, 34)}>
          <Rise style={{ paddingTop: 28, paddingHorizontal: 20, gap: 14 }}>
            <Text size={38} weight={300} lineHeight={1.05} accessibilityRole="header">
              Welcome{'\n'}back
            </Text>
            <Text size={14} color={color.body} style={{ marginBottom: 8 }}>
              Log in to your lookbook.
            </Text>
            <Button title="Sign in with passkey" variant="oxblood" href="/AppLock" style={{ height: 54, borderRadius: 27 }} left={<Icon name="faceId" size={18} color={color.paper} strokeWidth={2} />} />
            <Button title="Continue with Apple" onPress={send} style={{ height: 54, borderRadius: 27 }} left={<AppleMark />} />
            <Button title="Continue with Google" variant="outline" onPress={send} left={<GoogleMark />} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 8 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: color.lineStrong }} />
              <Label color={color.sub}>or email</Label>
              <View style={{ flex: 1, height: 1, backgroundColor: color.lineStrong }} />
            </View>
            <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" returnKeyType="send" onSubmitEditing={send} style={{ height: 48 }} />
            <Button title="Email me a sign-in link" onPress={send} disabled={busy} style={{ height: 54, borderRadius: 27, marginTop: 10 }} />
            <Text size={12} color={color.sub} align="center" style={{ marginTop: 4 }}>
              No password to remember. The link works for 15 minutes.
            </Text>
          </Rise>
        </ScreenScroll>
      ) : (
        <View accessibilityLiveRegion="polite" style={{ paddingTop: 80, paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
          <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={30} height={30} viewBox="0 0 24 24" accessible={false}>
              <Path d="M3 6h18v12H3z M3 6l9 7 9-7" fill="none" stroke={color.ink} strokeWidth={1.4} />
            </Svg>
          </View>
          <Text size={30} weight={300} accessibilityRole="header">
            Check your email
          </Text>
          <Text size={14} lineHeight={1.5} color={color.body} align="center">
            We sent a sign-in link to{'\n'}
            <Text size={14} weight={500}>
              {email || 'your email'}
            </Text>
            . Tap it on this phone to log in.
          </Text>
          <Button
            title="Open mail app"
            style={{ height: 54, borderRadius: 27, marginTop: 12 }}
            onPress={() => {
              void Linking.openURL('message:').catch(() => undefined);
              router.replace('/Main');
            }}
          />
          <Button title="Use a different email" variant="text" onPress={() => setSent(false)} />
        </View>
      )}
      <Press accessibilityRole="link" onPress={() => router.push('/SignUp')} style={{ position: 'absolute', left: 0, right: 0, bottom: Math.max(insets.bottom, 34), minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <Text size={13} color={color.body}>
          New to POSECLIP?{' '}
          <Text size={13} style={{ textDecorationLine: 'underline' }}>
            Create an account
          </Text>
        </Text>
      </Press>
    </Screen>
  );
}

function AppleMark() {
  return (
    <Svg width={16} height={18} viewBox="0 0 16 19" accessible={false}>
      <Path fill={color.paper} d="M13.2 10c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.9-.8-3.1-.8C3.6 4.7 2.1 5.6 1.3 7c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.4 2.9 2.4s1.6-.8 3.1-.8 1.8.8 3.1.8 2-1.2 2.8-2.3c.9-1.3 1.2-2.6 1.3-2.6-.1-.1-2.5-1-2.5-4.1zM10.9 3c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" />
    </Svg>
  );
}

function GoogleMark() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" accessible={false}>
      <Path fill={color.ink} d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0012 22z M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 000 9.2z M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 003.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6z" />
    </Svg>
  );
}
