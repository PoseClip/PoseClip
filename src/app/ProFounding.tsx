import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Button } from '@/ui';
import { Rise } from '@/motion';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { session } from '@/state/session';
import { FeatureRow, FOUNDING_FEE_LINE, FOUNDING_WAIVER_DAYS, POSECLIP_FEE_LABEL, addMonths, formatDay, proPer, proPrice } from '@/components/pro';

/**
 * Founding brand invitation (design/ProFounding.dc.html), dark.
 * Pro free for the offer months, POSECLIP's share waived for the first 90 days (the fee line comes from
 * splitSellerHubSale's foundingWaiver), founding mark, the brand's code, and "Claim N months free":
 * once claimed the session moves to Pro and the CTA becomes "Pro is on · see what sells" (/ProAnalytics).
 * Search params: ?months=3|6 (design prop `months`, default 6).
 */

const WORD: Record<number, string> = { 3: 'Three', 6: 'Six' };

export default function ProFoundingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ months?: string }>();
  const m = params.months === '3' ? 3 : 6;
  const until = formatDay(addMonths(new Date(), m));
  const [claimed, setClaimed] = useState(false);
  const barH = 14 + 54 + 8 + 16 + Math.max(insets.bottom, 34);

  return (
    <Screen dark background={color.ink}>
      <ScreenScroll bottomBar={barH}>
        <Header onDark backHref="/ProPlans" />
        <Rise>
          <View style={{ paddingTop: 18, paddingHorizontal: 20 }}>
            <Label letterSpacing={1.5} color={color.ember}>
              Invitation · Founding brand · 1 of 100 spots
            </Label>
            <Display size={40} lineHeight={1.02} color={color.paper} accessibilityRole="header" style={{ marginTop: 10 }}>
              {`${WORD[m]} months of Pro, on us.`}
            </Display>
            <Text size={15} lineHeight={1.5} color={color.stone} style={{ marginTop: 14 }}>
              {`You’re one of the first designers on POSECLIP. Founding brands get Seller Hub Pro free, POSECLIP’s ${POSECLIP_FEE_LABEL} share of the fee waived for the first ${FOUNDING_WAIVER_DAYS} days, a founding mark on their storefront for good, and a direct line to the team.`}
            </Text>
          </View>
          <View accessibilityRole="list" style={{ marginTop: 20, marginHorizontal: 20, borderTopWidth: 1, borderTopColor: color.body }}>
            <FeatureRow onDark label="Our fee on sales" value={FOUNDING_FEE_LINE} />
            <FeatureRow onDark label="Which looks and angles sell" />
            <FeatureRow onDark label="Magazine storefront with the founding mark" />
            <FeatureRow onDark label="A featured drop and 3 promoted looks a month" />
          </View>
          <View style={{ marginTop: 14, marginHorizontal: 20, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: color.darkStage }}>
            <Text size={13} lineHeight={1.5} color={color.line}>
              <Text size={13} color={color.ember}>
                Tip:
              </Text>{' '}
              add sizes and fit notes to every piece. Creators tag pieces they can describe well, so complete listings get into more looks early.
            </Text>
          </View>
          <View style={{ marginTop: 18, marginHorizontal: 20, paddingVertical: 14, paddingHorizontal: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: color.sub, borderRadius: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <View style={{ gap: 2, flexShrink: 1 }}>
              <Label color={color.muted}>Your code</Label>
              <Text size={16} letterSpacing={1} color={color.paper} selectable>
                {`LUNE-FOUNDING-0${m}`}
              </Text>
            </View>
            <Text size={12} color={color.muted}>
              For Lune Atelier
            </Text>
          </View>
          <Text size={13} lineHeight={1.5} color={color.muted} style={{ margin: 14, marginHorizontal: 20 }}>
            {`No card needed now, and nothing renews on its own: we remind you 7 days before ${until}, and Pro only continues if you choose to keep it at ${proPrice('monthly')} ${proPer('monthly')}. Otherwise you drop to Free with nothing to cancel. Your founding mark stays either way. Questions: business@poseclip.com.`}
          </Text>
        </Rise>
      </ScreenScroll>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 14, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 34), backgroundColor: color.ink, borderTopWidth: 1, borderTopColor: color.body }}>
        {claimed ? (
          <Button title="Pro is on · see what sells" variant="oxblood" style={{ height: 54, borderRadius: 27 }} onPress={() => router.push('/ProAnalytics')} />
        ) : (
          <Button
            title={`Claim ${m} months free`}
            variant="filledLight"
            style={{ height: 54, borderRadius: 27 }}
            onPress={() => {
              session.set({ plan: 'Pro' });
              setClaimed(true);
            }}
          />
        )}
        <Text size={12} color={color.muted} align="center" accessibilityLiveRegion="polite" style={{ marginTop: 8 }}>
          {claimed ? `Pro is free until ${until}.` : 'Offer open until Jan 31, 2027'}
        </Text>
      </View>
    </Screen>
  );
}
