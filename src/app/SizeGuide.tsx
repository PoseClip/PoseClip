import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Press, Icon, BottomBar, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { RangeSlider } from '@/components/shop';

/**
 * Shop · Size guide (design/SizeGuide.dc.html).
 * Units, a chest slider and a fit preference pick a size ("We'd pick M"),
 * the garment measurement table highlights it, how to measure, a link to the
 * angles, and "Choose M" sends the size back to the product page.
 *
 * Search params (optional; defaults are the design's):
 *   unit   cm | in        (default cm)
 *   chest  78–110 (cm)    (default 88)
 *   fit    close | relaxed (default relaxed)
 */
const SZ = ['XS', 'S', 'M', 'L', 'XL'] as const;
const CM: { label: string; v: number[] }[] = [
  { label: 'Chest', v: [92, 96, 100, 106, 112] },
  { label: 'Shoulder', v: [41, 42.5, 44, 45.5, 47] },
  { label: 'Sleeve', v: [59, 60, 61, 62, 63] },
  { label: 'Length', v: [70, 71, 72, 73, 74] },
];
/** Top of each size's body chest range, cm. */
const BODY = [84, 89, 95, 101, 108];
const DISCLAIMER = 'Fit, size and color can still vary. Fit matches, size picks and reviews are a guide, not a guarantee, and colors on screen may look different in person. Prices are set by each seller and can change until you check out. POSECLIP isn’t responsible for how a piece fits or looks; returns follow the seller’s policy, and your rights under consumer law aren’t affected.';
const BAR_H = 12 + 54;

export default function SizeGuideScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ unit?: string; chest?: string; fit?: string }>();
  const [unit, setUnit] = useState<'cm' | 'in'>(params.unit === 'in' ? 'in' : 'cm');
  const [chest, setChest] = useState(() => {
    const n = Number(params.chest);
    return Number.isFinite(n) && n >= 78 && n <= 110 ? Math.round(n) : 88;
  });
  const [fit, setFit] = useState<'close' | 'relaxed'>(params.fit === 'close' ? 'close' : 'relaxed');

  const inch = unit === 'in';
  const fmt = (cm: number) => (inch ? String(Math.round((cm / 2.54) * 2) / 2) : String(cm));
  let i = BODY.findIndex((b) => chest <= b);
  if (i < 0) i = 4;
  const base = i;
  if (fit === 'relaxed' && i < 4) i += 1;
  const rec = SZ[i];
  const recWhy = fit === 'relaxed' && base < 4 ? `Your usual is ${SZ[base]}; one up gives the soft shoulder.` : 'Matches your chest with room to layer a knit.';
  const chestLabel = `${fmt(chest)} ${inch ? 'in' : 'cm'}`;

  return (
    <Screen>
      <ScreenScroll bottomBar={BAR_H + Math.max(insets.bottom, 16)}>
        <Rise>
          <Header backHref="/Product" />
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Label letterSpacing={1.4} color={color.sub}>
              Maison Verre
            </Label>
            <Text size={32} weight={300} lineHeight={1.05} accessibilityRole="header" style={{ marginTop: 4 }}>
              Size guide
            </Text>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
              Soft-shoulder blazer. Fits true to size for 87% of 312 reviewers; the shoulder is relaxed, so size up for a softer drape.
            </Text>
          </View>

          <View accessibilityRole="radiogroup" accessibilityLabel="Units" style={{ alignSelf: 'flex-start', flexDirection: 'row', gap: 4, marginHorizontal: 16, marginBottom: 14, padding: 4, borderRadius: 20, backgroundColor: color.surface }}>
            {(
              [
                ['cm', 'cm'],
                ['in', 'inches'],
              ] as const
            ).map(([id, label]) => (
              <Pill key={id} label={label} on={unit === id} onPress={() => setUnit(id)} clear />
            ))}
          </View>

          <View accessibilityLabel="Find my size" style={{ marginHorizontal: 16, padding: 16, borderRadius: 16, backgroundColor: color.surface }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Label letterSpacing={1.4} color={color.sub}>
                Your chest
              </Label>
              <Text size={20}>{chestLabel}</Text>
            </View>
            <RangeSlider min={78} max={110} step={1} value={chest} onChange={setChest} accessibilityLabel="Chest measurement" accessibilityValueText={chestLabel} style={{ marginVertical: -4 }} />
            <View accessibilityRole="radiogroup" accessibilityLabel="How you like it" style={{ flexDirection: 'row', gap: 8 }}>
              {(
                [
                  ['close', 'Closer fit'],
                  ['relaxed', 'Relaxed, like Noor'],
                ] as const
              ).map(([id, label]) => (
                <Pill key={id} label={label} on={fit === id} onPress={() => setFit(id)} />
              ))}
            </View>
            <Text size={16} lineHeight={1.4} accessibilityLiveRegion="polite" style={{ marginTop: 12 }}>
              We’d pick{' '}
              <Text size={16} weight={500}>
                {rec}
              </Text>
              . {recWhy}
            </Text>
            <Text size={11} lineHeight={1.5} color={color.sub} style={{ marginTop: 8 }}>
              {DISCLAIMER}
            </Text>
          </View>

          <View accessibilityLabel="Garment measurements" style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Label letterSpacing={1.4} color={color.sub}>
              Garment measurements · {inch ? 'inches' : 'cm'}
            </Label>
            <View style={{ marginTop: 8 }}>
              <View style={{ flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.ink }}>
                <View style={{ width: 76 }} />
                {SZ.map((label, j) => (
                  <Cell key={label} on={j === i} header>
                    {label}
                  </Cell>
                ))}
              </View>
              {CM.map((r) => (
                <View key={r.label} style={{ flexDirection: 'row', minHeight: 40, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: color.line }} accessibilityLabel={`${r.label}: ${r.v.map((x, j) => `${SZ[j]} ${fmt(x)}`).join(', ')}`}>
                  <Text size={13} color={color.body} style={{ width: 76 }}>
                    {r.label}
                  </Text>
                  {r.v.map((x, j) => (
                    <Cell key={SZ[j]} on={j === i}>
                      {fmt(x)}
                    </Cell>
                  ))}
                </View>
              ))}
            </View>
          </View>

          <View accessibilityLabel="How to measure" style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Label letterSpacing={1.4} color={color.sub}>
              How to measure yourself
            </Label>
            <View style={{ marginTop: 8, paddingLeft: 4, gap: 2 }}>
              {['Chest: around the fullest part, tape level under the arms.', 'Shoulder: seam to seam across the back.', 'Sleeve: shoulder seam to wrist bone, arm relaxed.'].map((s, n) => (
                <Text key={s} size={14} lineHeight={1.6} color={color.body}>
                  {n + 1}. {s}
                </Text>
              ))}
            </View>
          </View>

          <Press accessibilityRole="link" pressScale={0.98} onPress={() => router.push('/Angles')} style={{ marginTop: 18, marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text size={15}>See the fit from every angle</Text>
              <Text size={12} color={color.sub}>
                @noor.wears in S, 5'7", sized up · back and 3/4 show the shoulder
              </Text>
            </View>
            <Icon name="chevronRight" size={16} color={color.ink} />
          </Press>
        </Rise>
      </ScreenScroll>

      <BottomBar style={{ paddingHorizontal: 16 }}>
        <Button title={`Choose ${rec}`} style={{ height: 54, borderRadius: 27 }} onPress={() => router.navigate({ pathname: '/Product', params: { size: rec } })} />
      </BottomBar>
    </Screen>
  );
}

/** 32 pt radio pill: ink when on, white (or clear inside the units track) when off. */
function Pill({ label, on, onPress, clear }: { label: string; on: boolean; onPress: () => void; clear?: boolean }) {
  return (
    <Press accessibilityRole="radio" accessibilityState={{ selected: on, checked: on }} haptic="selection" onPress={onPress} style={{ height: 32, paddingHorizontal: 14, borderRadius: 16, backgroundColor: on ? color.ink : clear ? 'transparent' : color.paper, alignItems: 'center', justifyContent: 'center' }}>
      <Text size={12} color={on ? color.paper : color.ink}>
        {label}
      </Text>
    </Press>
  );
}

/** Table cell; the recommended size's column is bold on a soft gray. */
function Cell({ children, on, header }: { children: string; on: boolean; header?: boolean }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: on ? 4 : 0, borderRadius: 6, backgroundColor: on ? color.surface : 'transparent' }}>
      <Text size={13} weight={on ? 500 : 400} color={on ? color.ink : header ? color.sub : color.ink} align="center">
        {children}
      </Text>
    </View>
  );
}
