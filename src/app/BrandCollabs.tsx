import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, BottomBar, Button, Chip, ChipRow, Field, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { SwitchRow } from '@/components/settings';
import { PageIntro, SectionRule, FinePrint, OfferSplit, BRAND_FEES_CENTS, BRAND_CREATOR_COUNTS } from '@/components/live';

/**
 * Seller hub · Post a collab (design/BrandCollabs.dc.html), the brand side.
 * The dark "Angle Proof brief" banner → /AngleProofBrief. Brief title, what to post,
 * fee per creator, creators, two switches, and the budget box (creators 85%, POSECLIP 15%,
 * from splitCollab). "Fund and post" flips to "Posted · $X held ✓". Back → /Sellers.
 * No search params.
 */
export default function BrandCollabsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('Style the soft-shoulder blazer 3 ways');
  const [ask, setAsk] = useState('One look from six angles plus a 20-second clip.');
  const [fee, setFee] = useState(60000);
  const [n, setN] = useState(10);
  const [top, setTop] = useState(true);
  const [ship, setShip] = useState(true);
  const [posted, setPosted] = useState(false);
  const budget = fee * n;
  const barH = 66 + Math.max(insets.bottom, 16);

  return (
    <Screen>
      <ScreenScroll form bottomBar={barH}>
        <Header backHref="/Sellers" />
        <Rise>
          <Press
            accessibilityRole="link"
            onPress={() => router.push('/AngleProofBrief')}
            style={{ marginTop: 8, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
          >
            <Text size={14} color={color.paper} style={{ flex: 1 }}>
              New · Angle Proof brief, four set shots
            </Text>
            <Text size={14} color={color.paper} accessible={false}>
              ›
            </Text>
          </Press>
          <PageIntro eyebrow="Seller hub" title="Post a collab" body="Pay creators a flat fee to post. You fund it up front; creators are paid within 72 hours of posting." />
          <View style={{ paddingHorizontal: 16, gap: 16 }}>
            <Field label="Brief title" value={title} onChangeText={setTitle} maxLength={60} style={{ height: 48 }} />
            <Field label="What to post" value={ask} onChangeText={setAsk} multiline numberOfLines={3} style={{ height: undefined, minHeight: 72, paddingVertical: 10, paddingHorizontal: 12, lineHeight: 22, textAlignVertical: 'top' }} />
            <FinePrint style={{ marginTop: -8 }}>You can say what to show, not what to say. Briefs can’t ask creators to hide negatives or skip the “Paid partnership” label.</FinePrint>

            <SectionRule>Fee per creator</SectionRule>
            <ChipRow accessibilityLabel="Fee">
              {BRAND_FEES_CENTS.map((f) => (
                <Chip key={f} label={formatUSD(f)} selected={fee === f} onPress={() => setFee(f)} />
              ))}
            </ChipRow>

            <SectionRule>Creators</SectionRule>
            <ChipRow accessibilityLabel="Creators">
              {BRAND_CREATOR_COUNTS.map((c) => (
                <Chip key={c} label={String(c)} selected={n === c} onPress={() => setN(c)} />
              ))}
            </ChipRow>

            <View>
              <SwitchRow title="Top creators first" detail="They see it 48 hours before everyone else" value={top} onValueChange={setTop} minHeight={54} />
              <SwitchRow title="Send the piece free" detail="We email each creator a prepaid order for their size" value={ship} onValueChange={setShip} minHeight={54} />
            </View>

            <OfferSplit budgetCents={budget} budgetLabel={`Budget (${n} × ${formatUSD(fee)})`} note="Charged now and held. Spots no one fills are refunded when the brief closes." style={{ marginBottom: 16 }} />
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        <Button
          title={posted ? `Posted · ${formatUSD(budget)} held ✓` : `Fund and post · ${formatUSD(budget)}`}
          accessibilityState={{ selected: posted }}
          haptic="medium"
          style={{ height: 54, borderRadius: 27 }}
          onPress={() => setPosted(true)}
        />
      </BottomBar>
    </Screen>
  );
}
