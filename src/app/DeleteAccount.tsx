import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Row, Field, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { session, useSession } from '@/state/session';
import { Note, LinkRow } from '@/components/settings';

/**
 * Delete account (design/DeleteAccount.dc.html).
 * Inline destructive confirmation: what goes, the open-order note, type DELETE to enable the
 * oxblood "Delete my account" button; then "Your account is deleted" and Done → Welcome (session reset).
 * No search params.
 */
const GOES = ['48 looks and their angle clips', 'Your profile, lookbooks and saved pieces', 'Messages, comments, heat and reviews', 'Your storefront and listings, if you sell'];

export default function DeleteAccountScreen() {
  const router = useRouter();
  const username = useSession((s) => s.username);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const ok = typed.trim().toUpperCase() === 'DELETE';

  const finish = () => {
    session.reset();
    router.replace('/Welcome');
  };

  return (
    <Screen>
      <Header backHref="/Settings" />
      {!done ? (
        <ScreenScroll form>
          <Rise>
            <ScreenTitle title="Delete account" />
            <View style={{ padding: 16, gap: 14 }}>
              <Text size={15} lineHeight={1.5}>
                This deletes{' '}
                <Text size={15} weight={500}>
                  @{username}
                </Text>{' '}
                for good. It can’t be undone.
              </Text>
              <View accessibilityRole="list" style={{ borderTopWidth: 1, borderTopColor: color.ink }}>
                {GOES.map((g) => (
                  <Row key={g} title={g} />
                ))}
              </View>
              <Note radius={0} textColor={color.body}>
                <Text size={13} weight={500} color={color.ink}>
                  You have 1 order on its way.
                </Text>{' '}
                It will still arrive. We keep order receipts only as long as the law requires.
              </Note>
              <Field label="Type DELETE to confirm" value={typed} onChangeText={setTyped} autoCapitalize="characters" autoCorrect={false} returnKeyType="done" containerStyle={{ marginTop: 6 }} style={{ height: 48, borderBottomColor: color.ink }} />
              <Press
                accessibilityLabel="Delete my account"
                accessibilityState={{ disabled: !ok }}
                accessibilityHint={ok ? undefined : 'Type DELETE above to enable'}
                pressScale={ok ? 0.97 : 1}
                onPress={() => {
                  if (ok) setDone(true);
                }}
                style={{ height: 54, borderRadius: 27, backgroundColor: ok ? color.oxblood : '#EDEDEA', alignItems: 'center', justifyContent: 'center' }}
              >
                <Label letterSpacing={2} color={ok ? color.paper : color.placeholder}>
                  Delete my account
                </Label>
              </Press>
              <LinkRow title="Keep my account" onPress={() => router.navigate('/Settings')} />
            </View>
          </Rise>
        </ScreenScroll>
      ) : (
        <View accessibilityLiveRegion="polite" style={{ paddingTop: 100, paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
          <Display size={32} align="center" accessibilityRole="header">
            Your account is deleted
          </Display>
          <Text size={14} lineHeight={1.5} color={color.body} align="center">
            Everything is removed within 30 days. Thanks for posing with us.
          </Text>
          <Button title="Done" onPress={finish} style={{ height: 54, borderRadius: 27, marginTop: 16 }} />
        </View>
      )}
    </Screen>
  );
}
