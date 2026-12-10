import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, Chip } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD, splitCollab, SELLER_HUB_FEE, FIT_VERIFIED_BRAND_RATE, COLLAB_CREATOR_SHARE } from '@/lib/rules/fees';
import { FactCard, ReasonList, ExplainerLabel } from '@/components/fit';

/**
 * Fit-verified badge and 25% tier (design/FitVerified.dc.html).
 * Back → /Product. What the badge means, how this blazer earned it for you
 * (23 people built like you, 20 kept it in S), why brands pay more for it, and
 * a Standard 20% / Fit-verified 25% picker that splits the commission on a
 * $200 order 85/15 between the creator and POSECLIP (src/lib/rules/fees.ts).
 *
 * Search params (optional):
 *   tier   Standard | Fit-verified   (default Fit-verified)
 */
const ORDER_CENTS = 20000;
const pct = (rate: number) => `${Math.round(rate * 100)}%`;
const TIERS = [
  { key: 'Standard', label: `Standard · ${pct(SELLER_HUB_FEE)}`, rate: SELLER_HUB_FEE },
  { key: 'Fit-verified', label: `Fit-verified · ${pct(FIT_VERIFIED_BRAND_RATE)}`, rate: FIT_VERIFIED_BRAND_RATE },
] as const;
const ME = [
  { k: 'People built like you', v: '23' },
  { k: 'Kept it in S', v: '20 of 23' },
  { k: 'Suggested size', v: 'S', weight: 600 },
] as const;
const WHY = [
  { icon: '↺', title: 'Fewer returns', body: 'Orders that come through a fit match get sent back less, which saves brands shipping and restocking.' },
  { icon: '%', title: 'A higher rate for fit matches', body: `Brands pay ${pct(FIT_VERIFIED_BRAND_RATE)} instead of ${pct(SELLER_HUB_FEE)} on orders that came through a fit match.` },
] as const;

export default function FitVerifiedScreen() {
  const params = useLocalSearchParams<{ tier?: string }>();
  const [tier, setTier] = useState<(typeof TIERS)[number]['key']>(params.tier === 'Standard' ? 'Standard' : 'Fit-verified');
  const rate = TIERS.find((t) => t.key === tier)?.rate ?? FIT_VERIFIED_BRAND_RATE;
  const commissionCents = Math.round(ORDER_CENTS * rate);
  const split = splitCollab(commissionCents);
  const creatorPct = pct(COLLAB_CREATOR_SHARE);
  const poseclipPct = pct(1 - COLLAB_CREATOR_SHARE);

  return (
    <Screen>
      <Header backHref="/Product" />
      <ScreenScroll contentContainerStyle={{ paddingBottom: 24 }}>
        <Rise>
          <View style={{ paddingTop: 10, paddingHorizontal: 16 }}>
            <View style={{ alignSelf: 'flex-start', height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.surface, justifyContent: 'center' }}>
              <Label letterSpacing={1.2}>Fit-verified</Label>
            </View>
            <Display lineHeight={1.04} accessibilityRole="header" style={{ marginTop: 12 }}>
              Likely to fit you
            </Display>
            <Text size={15} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
              This badge means people who share your height, size and fit preference bought this piece in the size we suggest and kept it.
            </Text>
          </View>

          <ExplainerLabel>For this blazer</ExplainerLabel>
          <FactCard rows={ME} style={{ marginHorizontal: 16 }} />

          <ExplainerLabel>Why brands pay more for it</ExplainerLabel>
          <ReasonList items={WHY} style={{ marginHorizontal: 16 }} />

          <ExplainerLabel>{`Commission on a ${formatUSD(ORDER_CENTS)} order`}</ExplainerLabel>
          <View accessibilityRole="radiogroup" style={{ marginHorizontal: 16, flexDirection: 'row', gap: 6, marginBottom: 6 }}>
            {TIERS.map((t) => (
              <Chip key={t.key} label={t.label} selected={tier === t.key} haptic="selection" onPress={() => setTier(t.key)} style={{ flex: 1, height: 40, borderRadius: 20 }} />
            ))}
          </View>
          <FactCard
            rows={[
              { k: 'Brand pays', v: formatUSD(commissionCents) },
              { k: `Creator keeps (${creatorPct})`, v: formatUSD(split.creatorCents) },
              { k: `POSECLIP keeps (${poseclipPct})`, v: formatUSD(split.poseclipCents), weight: 600 },
            ]}
            style={{ marginHorizontal: 16 }}
          />
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ margin: 14, marginHorizontal: 16 }}>
            Creators keep {creatorPct} of brand commission and POSECLIP {poseclipPct}. The badge is never for sale: it only appears when enough people built like you kept the piece.
          </Text>
          <Text size={11} lineHeight={1.5} color={color.sub} style={{ marginHorizontal: 16, marginBottom: 14 }}>
            Fit, size and color can still vary. Fit matches, size picks and reviews are a guide, not a guarantee, and colors on screen may look different in person. Prices are set by each seller and can change until you check out. POSECLIP isn’t responsible for how a piece fits or looks; returns follow the seller’s policy, and your rights under consumer law aren’t affected.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
