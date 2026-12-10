import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Field, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { checkPassword, PASSWORD_MIN_LENGTH } from '@/lib/rules/account';
import { session, useSession } from '@/state';
import { accessGreen } from '@/components/access';

/**
 * Access 4 · New password (design/SetPassword.dc.html).
 * The waitlist code got the member in; they keep their username and set a password
 * (≥ 12 characters from the rules library, plus the design's strength hints), then continue to Invites.
 * No design props.
 */
export default function SetPasswordScreen() {
  const router = useRouter();
  const username = useSession((s) => s.username);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');

  const check = checkPassword(pw);
  const firstName = username.replace('@', '').split('.')[0];
  const rules: { text: string; ok: boolean }[] = [
    { text: `At least ${PASSWORD_MIN_LENGTH} characters`, ok: check.length },
    { text: 'An uppercase and a lowercase letter', ok: check.mixed },
    { text: 'A number', ok: check.number },
    { text: 'A symbol, like ! ? # or %', ok: /[^A-Za-z0-9]/.test(pw) },
    { text: 'Doesn’t contain your username', ok: !!pw && !pw.toLowerCase().includes(firstName) },
    { text: 'Both passwords match', ok: !!pw && pw === pw2 },
  ];
  const allOk = rules.every((r) => r.ok);

  const save = () => {
    if (!allOk) return;
    session.set({ access: 'member' });
    router.push('/Invites');
  };

  return (
    <Screen>
      <ScreenScroll form>
        <Rise>
          <Header backHref="/AccessCode" center="wordmarkText" />
          <ScreenTitle title="New password" right={<Label color={color.sub}>Almost in</Label>} />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            You’re in. Create a new password to finish. Next time, just sign in with your username and this password.
          </Text>
          <View style={{ paddingTop: 18, paddingHorizontal: 16, gap: 16 }}>
            <View style={{ minHeight: 52, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <View style={{ gap: 2 }}>
                <Label color={color.sub}>Username · kept</Label>
                <Text size={16}>{`@${username}`}</Text>
              </View>
              <Press accessibilityRole="link" accessibilityLabel="Change it anytime in Edit profile" onPress={() => router.push('/EditProfile')} style={{ minHeight: 44, justifyContent: 'center' }}>
                <Text size={12} color={color.sub} align="right">
                  Change it anytime in{'\n'}
                  <Text size={12} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                    Edit profile
                  </Text>
                </Text>
              </Press>
            </View>
            <Field label="New password" value={pw} onChangeText={setPw} secureTextEntry autoCapitalize="none" autoCorrect={false} autoComplete="new-password" textContentType="newPassword" returnKeyType="next" />
            <Field label="Confirm password" value={pw2} onChangeText={setPw2} secureTextEntry autoCapitalize="none" autoCorrect={false} autoComplete="new-password" textContentType="newPassword" returnKeyType="done" onSubmitEditing={save} />
            <View accessibilityLabel="Password rules" accessibilityRole="list" style={{ gap: 6 }}>
              {rules.map((r) => (
                <View key={r.text} style={{ flexDirection: 'row', gap: 8 }} accessible accessibilityLabel={`${r.text}: ${r.ok ? 'done' : 'not yet'}`}>
                  <Text size={13} color={r.ok ? accessGreen : color.sub} accessible={false}>
                    {r.ok ? '✓' : '○'}
                  </Text>
                  <Text size={13} color={r.ok ? accessGreen : color.sub} style={{ flex: 1 }}>
                    {r.text}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
            <Button title="Save password and go in" onPress={save} disabled={!allOk} style={{ height: 54, borderRadius: 27 }} />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
