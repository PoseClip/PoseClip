import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Button, Header, Icon, Row, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ClipThumb, PROOF_ANGLES, proof } from '@/components/capture';

/**
 * Angle Proof · review and badge (design/AngleProofReview.dc.html).
 * The four set shots as tiles, what the phone checked, why the format matters,
 * and Post with Angle Proof, which becomes "Posted ✓".
 * Links: Back → '/AngleProof', See how shoppers compare looks → '/Compare'.
 * Search params: `posted=1` previews the posted state.
 */
const TILES: { angle: (typeof PROOF_ANGLES)[number] }[] = PROOF_ANGLES.map((angle) => ({ angle }));
const ROWS = [
  ['Full body in frame', '4 of 4'],
  ['Angle matches the outline', '4 of 4'],
  ['Even light, no heavy filters', 'Passed'],
  ['Same distance each shot', 'Passed'],
] as const;
const PASS = '#2E6B3A';

export default function AngleProofReviewScreen() {
  const params = useLocalSearchParams<{ posted?: string }>();
  const insets = useSafeAreaInsets();
  const [posted, setPosted] = useState(params.posted === '1');
  const barHeight = 14 + 52 + Math.max(insets.bottom, 34);

  const post = () => {
    setPosted(true);
    proof.set({ posted: true });
  };

  return (
    <Screen>
      <Header backHref="/AngleProof" />
      <ScreenScroll bottomBar={barHeight}>
        <Rise>
          <ScreenTitle
            title="Angle Proof"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                Look 09
              </Label>
            }
          />
          <View style={{ paddingTop: 16, paddingHorizontal: 16, gap: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: color.ink }}>
                <Icon name="check" size={11} color={color.ember} strokeWidth={2.4} />
                <Label letterSpacing={1.2} color={color.paper}>
                  Angle Proof
                </Label>
              </View>
              <Text size={13} color={color.sub} accessibilityLiveRegion="polite">
                {posted ? 'Posted with the badge' : 'All four shots passed'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 6 }}>
              {TILES.map((t) => (
                <ClipThumb key={t.angle} angle={t.angle} done />
              ))}
            </View>

            <View style={{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }}>
              <Label letterSpacing={1.4} color={color.sub}>
                Checked on your phone
              </Label>
              {ROWS.map(([k, v]) => (
                <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Text size={14} style={{ flexShrink: 1 }}>
                    {k}
                  </Text>
                  <Text size={14} color={PASS}>
                    {v}
                  </Text>
                </View>
              ))}
            </View>

            <Text size={13} lineHeight={1.55} color={color.sub}>
              Every Angle Proof look uses the same four shots, so shoppers can compare any two outfits side by side. Looks with the badge show first in Compare and Fit Twins.
            </Text>

            <Row title="See how shoppers compare looks" href="/Compare" style={{ borderTopWidth: 1, borderTopColor: color.line }} />
          </View>
        </Rise>
      </ScreenScroll>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 14, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34) }}>
        <Svg pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} width="100%" height="100%">
          <Defs>
            <LinearGradient id="review-fade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color.paper} stopOpacity={0} />
              <Stop offset="0.22" stopColor={color.paper} stopOpacity={1} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#review-fade)" />
        </Svg>
        <Button title={posted ? 'Posted ✓' : 'Post with Angle Proof'} onPress={post} disabled={posted} accessibilityState={{ disabled: posted }} />
      </View>
    </Screen>
  );
}
