import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Button, Header, Screen, ScreenScroll } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Countdown, DropHero, DropPiece, StockRow, useCountdown, useTicker } from '@/components/drops';

/**
 * Drop · Winter tailoring, part 2 (design/DropLive.dc.html).
 * Before it opens: the badge reads "Drops at 10:00 AM", a Hours · Min · Sec countdown
 * ticks once a second and the alert button toggles between "You’ll get an alert at 10:00"
 * and "Notify me when it drops". At zero the badge blinks "● Live now" and the pieces
 * appear with their stock (under 5 left in oxblood); each price → /Product,
 * "See all 12 pieces" → /Storefront. Back → /Drops.
 * Search params: `opens` = seconds until the drop opens (design default 12; `opens=0` shows it live).
 */
const PIECES: DropPiece[] = [
  { name: 'Double-face wool coat', price: '$680', left: 7, bg: '#CBCBC7' },
  { name: 'Soft-shoulder blazer', price: '$520', left: 3, bg: '#D6D1C8' },
  { name: 'Pleated trouser', price: '$340', left: 21, bg: '#E2E2DE' },
];

export default function DropLiveScreen() {
  const { opens } = useLocalSearchParams<{ opens?: string }>();
  const start = Math.max(0, Number.parseInt(opens ?? '12', 10) || 0);
  const left = useCountdown(start);
  const live = left === 0;
  const blink = useTicker(live) % 2 === 1;
  const [remind, setRemind] = useState(true);

  return (
    <Screen>
      <Header backHref="/Drops" />
      <ScreenScroll>
        <Rise>
          <Hero>
            <DropHero live={live} blink={blink} />
          </Hero>
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 6 }}>
            <Label color={color.sub}>Maison Verre · Release</Label>
            <Text size={30} weight={300} lineHeight={1.1} accessibilityRole="header">
              Winter tailoring, part 2
            </Text>
            <Text size={14} color={color.body}>
              12 pieces · from $180 · 1,240 waiting
            </Text>
          </View>
          {!live ? (
            <View>
              <Countdown seconds={left} style={{ margin: 16 }} />
              <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
                <Button
                  title={remind ? 'You’ll get an alert at 10:00' : 'Notify me when it drops'}
                  variant={remind ? 'outline' : 'filled'}
                  haptic="light"
                  accessibilityState={{ selected: remind }}
                  onPress={() => setRemind((r) => !r)}
                  style={{ height: 54, borderRadius: 27 }}
                />
              </View>
            </View>
          ) : (
            <View>
              <View style={{ marginTop: 12, marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
                {PIECES.map((p) => (
                  <StockRow key={p.name} piece={p} href="/Product" />
                ))}
              </View>
              <View style={{ paddingTop: 16, paddingHorizontal: 16, paddingBottom: 24 }}>
                <Button title="See all 12 pieces" variant="outline" href="/Storefront" accessibilityRole="link" />
              </View>
            </View>
          )}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
