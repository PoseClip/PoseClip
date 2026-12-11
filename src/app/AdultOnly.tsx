import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Header, Screen, ScreenScroll, ScreenTitle, SectionTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ADULT_AGE, canSell } from '@/lib/rules/account';
import { useSession } from '@/state/session';
import { SwitchRow } from '@/components/settings';

/**
 * Selling is 18+ (design/AdultOnly.dc.html).
 * Shown when someone under 18 opens Sell on POSECLIP (SellerSetup redirects here when
 * canSell is false), Creator credit, Cash out, Payouts or Tax information.
 * What they can do now, a "Remind me when I turn 18" switch (on by default) and
 * Post a look → /Capture. Back → /SellerSetup as designed (Settings when the viewer
 * can't sell, so Back never bounces into the gate again). No search params; the
 * age and date in the card are the design's sample.
 */
const CANS = [
  { t: 'Post looks and clips', s: 'Pose, angles and runway clips' },
  { t: 'Tag the pieces you wear', s: 'Brands can confirm your tags' },
  { t: 'Shop from any look', s: 'Orders need a parent’s OK' },
  { t: 'Build your lookbooks', s: 'Followers and saves carry over at 18' },
];

export default function AdultOnlyScreen() {
  const router = useRouter();
  const band = useSession((s) => s.ageBand);
  const [remind, setRemind] = useState(true);

  return (
    <Screen>
      <ScreenScroll>
        <Header backHref={router.canGoBack() ? undefined : canSell(band) ? '/SellerSetup' : '/Settings'} />
        <Rise>
          <ScreenTitle title={`Selling is ${ADULT_AGE}+`} right={<Label color={color.sub}>Under 18</Label>} />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            Opening a storefront, earning creator credit and cashing out need an account holder who’s 18 or older. Payment and tax rules require an adult, and the ID check confirms it.
          </Text>
          <View style={{ marginTop: 14, marginHorizontal: 16, padding: 16, borderRadius: 16, backgroundColor: '#F6F5F2' }}>
            <Label color={color.oxblood}>Your account · age 17</Label>
            <Text size={15} lineHeight={1.5} style={{ marginTop: 6 }}>
              You can open a storefront or earn credit from Mar 14, 2027. Credit isn’t saved up before then.
            </Text>
          </View>
          <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <SectionTitle style={{ marginBottom: 6 }}>What you can do now</SectionTitle>
            {CANS.map((c) => (
              <View key={c.t} accessible style={{ minHeight: 56, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Text size={15}>{c.t}</Text>
                <Text size={12} color={color.sub}>
                  {c.s}
                </Text>
              </View>
            ))}
          </View>
          <View style={{ paddingTop: 12, paddingHorizontal: 16 }}>
            <SwitchRow title="Remind me when I turn 18" detail="One notification, on your birthday" value={remind} onValueChange={setRemind} last minHeight={60} />
          </View>
          <View style={{ paddingTop: 12, paddingHorizontal: 16 }}>
            <Button title="Post a look" href="/Capture" style={{ height: 54, borderRadius: 27 }} />
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10, marginHorizontal: 16 }}>
            Shown when someone under 18 opens Sell on POSECLIP, Creator credit, Cash out, Payouts or Tax information. Faking your age breaks the Terms.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
