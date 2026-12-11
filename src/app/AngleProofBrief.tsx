import React, { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD, splitCollab } from '@/lib/rules/fees';
import { GradientFill } from '@/components/runway';
import { FinePrint, BriefPieceRow, PROOF_PIECES, PROOF_CREATOR_COUNTS, PROOF_FEE_CENTS } from '@/components/live';

/**
 * Brand · Angle Proof brief (design/AngleProofBrief.dc.html).
 * Pick pieces and how many creators; the box shows per piece, per creator fee, shoots,
 * creators get 85% (splitCollab) and what you pay. "Send brief · $X" → "Brief sent ✓";
 * any change resets it. Back → /BrandCollabs. No search params.
 */
export default function AngleProofBriefScreen() {
  const insets = useSafeAreaInsets();
  const [sel, setSel] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const [n, setN] = useState(6);
  const [sent, setSent] = useState(false);
  const k = PROOF_PIECES.filter((_, i) => sel[i]).length;
  const total = k * n * PROOF_FEE_CENTS;
  const split = splitCollab(total);
  const footH = 14 + 52 + Math.max(insets.bottom, 34);

  return (
    <Screen>
      <ScreenScroll bottomBar={footH}>
        <Header backHref="/BrandCollabs" />
        <Rise>
          <ScreenTitle
            title="Angle Proof brief"
            right={
              <Label color={color.sub} accessibilityRole="text">
                Brand
              </Label>
            }
          />
          <View style={{ padding: 16, gap: 16 }}>
            <Text size={13} lineHeight={1.5} color={color.sub}>
              Pay creators to shoot your pieces in the four-angle format. Shots that fail the pose check are reshot at no cost.
            </Text>
            <View style={{ gap: 8 }}>
              <Label color={color.sub} accessibilityRole="header">
                Pieces
              </Label>
              {PROOF_PIECES.map((name, i) => (
                <BriefPieceRow
                  key={name}
                  name={name}
                  on={!!sel[i]}
                  onToggle={() => {
                    setSel({ ...sel, [i]: !sel[i] });
                    setSent(false);
                  }}
                />
              ))}
            </View>
            <View style={{ gap: 8 }}>
              <Label color={color.sub} accessibilityRole="header">
                Creators
              </Label>
              <ChipRow accessibilityLabel="Creators">
                {PROOF_CREATOR_COUNTS.map((c) => (
                  <Chip
                    key={c}
                    caps
                    label={`${c} creators`}
                    accessibilityLabel={`${c} creators`}
                    selected={n === c}
                    onPress={() => {
                      setN(c);
                      setSent(false);
                    }}
                    style={{ borderColor: color.ink, backgroundColor: n === c ? color.ink : 'transparent' }}
                  />
                ))}
              </ChipRow>
              <FinePrint>Picked for a range of heights and sizes, from the fit details creators typed in.</FinePrint>
            </View>
            <View accessibilityLabel="Brief summary" style={{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }}>
              <SumRow k="Per piece, per creator" v={formatUSD(PROOF_FEE_CENTS)} />
              <SumRow k="Shoots" v={String(k * n)} />
              <SumRow k={`Creators get ${Math.round(split.creatorShare * 100)}%`} v={formatUSD(split.creatorCents)} />
              <SumRow k="You pay" v={formatUSD(total)} bold />
            </View>
          </View>
        </Rise>
      </ScreenScroll>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 14, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34) }}>
        <GradientFill
          stops={[
            { offset: 0, color: '#FFFFFF', opacity: 0 },
            { offset: 0.22, color: '#FFFFFF' },
            { offset: 1, color: '#FFFFFF' },
          ]}
        />
        <Button title={sent ? 'Brief sent ✓' : `Send brief · ${formatUSD(total)}`} accessibilityState={{ selected: sent }} haptic="medium" disabled={total === 0} onPress={() => setSent(true)} />
      </View>
    </Screen>
  );
}

/** One 14 pt line of the summary box (the total in 600). */
function SumRow({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${k} ${v}`} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text size={14} weight={bold ? 600 : 400} style={{ flexShrink: 1 }}>
        {k}
      </Text>
      <Text size={14} weight={bold ? 600 : 400}>
        {v}
      </Text>
    </View>
  );
}
