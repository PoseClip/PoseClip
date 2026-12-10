import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Header, Press, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * Angle Proof · how it works (design/AngleProofInfo.dc.html).
 * Four numbered steps and a dark "For brands" card.
 * Links: Back → '/AngleProof', Post an Angle Proof brief → '/AngleProofBrief'. No search params.
 */
const STEPS = [
  ['1', 'A faint outline guides you', 'Front, side, back and a walk. Step into the outline and the camera takes it from there.'],
  ['2', 'Your phone checks each angle', 'Pose detection runs on the phone and confirms the angle, full body and light before you post.'],
  ['3', 'The badge goes on', 'Looks that meet the format get Angle Proof. Shoppers see it in the feed, Compare and Fit Twins.'],
  ['4', 'Freeform still works', 'Angle Proof is optional. Your usual six-angle shoot and runway clips stay as they are.'],
] as const;

export default function AngleProofInfoScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Header backHref="/AngleProof" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle
            title="Angle Proof"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                How it works
              </Label>
            }
          />
          <View style={{ padding: 16, gap: 18 }}>
            <Text size={22} weight={300} lineHeight={1.3}>
              Four set shots. One format. Any two outfits, compared fairly.
            </Text>
            <View accessibilityRole="list">
              {STEPS.map(([n, t, d]) => (
                <View key={n} style={{ flexDirection: 'row', gap: 10, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <Text size={24} weight={300} lineHeight={1} style={{ width: 34 }}>
                    {n}
                  </Text>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text size={15} weight={500}>
                      {t}
                    </Text>
                    <Text size={13} lineHeight={1.5} color={color.sub}>
                      {d}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
            <View style={{ padding: 16, borderRadius: 14, backgroundColor: color.ink, gap: 8 }}>
              <Label letterSpacing={1.4} color={color.ember}>
                For brands
              </Label>
              <Text size={18} weight={300} color={color.paper}>
                Have your pieces shot in Angle Proof
              </Text>
              <Text size={13} lineHeight={1.5} color="#CFCFCA">
                Brands pay creators to shoot new pieces in the four-angle format. Every shot passes the same pose check, so your product pages compare cleanly against anything else on POSECLIP.
              </Text>
              <Press accessibilityRole="link" onPress={() => router.push('/AngleProofBrief')} style={{ alignSelf: 'flex-start', height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: color.paper, justifyContent: 'center' }}>
                <Label letterSpacing={1.6} color={color.ink}>
                  Post an Angle Proof brief
                </Label>
              </Press>
            </View>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
