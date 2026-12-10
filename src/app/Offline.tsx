import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { Screen, Header, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH } from '@/components/social';

/**
 * Offline (design/Offline.dc.html): its own full screen, not a banner.
 * "Try again" counts attempts and changes the message after the first;
 * saved looks still open from the profile.
 */
export default function OfflineScreen() {
  const router = useRouter();
  const [tries, setTries] = useState(0);
  const msg = tries === 0 ? 'Check your Wi-Fi or data. Looks you already opened still play, and anything you posted will upload when you’re back.' : 'Still no connection. We’ll keep trying in the background.';
  const cta = tries === 0 ? 'Try again' : `Try again (${tries})`;

  return (
    <Screen>
      <Header backHref="/Main" />
      <Rise style={{ paddingTop: 120, paddingHorizontal: 28, alignItems: 'center', gap: 14 }}>
        <Glyph d={GLYPH.wifiOff} size={64} strokeWidth={1.1} />
        <Display size={32} align="center" accessibilityRole="header">
          You’re offline
        </Display>
        <Text size={14} lineHeight={1.5} color={color.body} align="center" accessibilityLiveRegion="polite">
          {msg}
        </Text>
        <Button title={cta} onPress={() => setTries((n) => n + 1)} style={{ height: 54, borderRadius: 27, marginTop: 12, alignSelf: 'stretch' }} />
        <Press accessibilityRole="link" onPress={() => router.push('/Profile')} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text size={13} style={{ textDecorationLine: 'underline' }}>
            Open saved looks
          </Text>
        </Press>
      </Rise>
    </Screen>
  );
}
