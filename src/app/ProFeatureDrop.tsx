import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, BottomBar, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { OptionRow } from '@/components/orders';
import { ProGate, ProTitle, TRIAL_DAYS, useProLocked } from '@/components/pro';

/**
 * Feature a drop (design/ProFeatureDrop.dc.html).
 * Pick a drop and a December day for a featured slot. Locked on Free: the "part of Pro" banner
 * and "Unlock with Pro · 14 days free" both go to /ProPlans. Unlocked on Pro: "Feature on Dec N"
 * books the slot ("Featured on Dec N ✓", 0 left in December).
 * Search params: ?plan=Free|Pro (design prop `plan`, default Free in the design); without it the
 * session plan decides.
 */

const DROPS = [
  { id: 'restock', title: 'Winter loafer restock', meta: 'Square-toe loafer · 412 waiting' },
  { id: 'sling', title: 'Slingback in oxblood', meta: 'New color · 186 waiting' },
] as const;
type Drop = (typeof DROPS)[number]['id'];
const FULL = [6, 15, 24];
const PAST_THROUGH = 2;
/** December 2026 starts on a Tuesday: one blank Monday, then 1–31, padded to whole weeks. */
const DAYS: (number | null)[] = (() => {
  const d: (number | null)[] = [null];
  for (let n = 1; n <= 31; n++) d.push(n);
  while (d.length % 7) d.push(null);
  return d;
})();
const WEEKS = Array.from({ length: DAYS.length / 7 }, (_, w) => DAYS.slice(w * 7, w * 7 + 7));
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function ProFeatureDropScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ plan?: string }>();
  const locked = useProLocked(params.plan === 'Pro' || params.plan === 'Free' ? params.plan : undefined);
  const [drop, setDrop] = useState<Drop>('restock');
  const [day, setDay] = useState(19);
  const [done, setDone] = useState(false);

  return (
    <Screen>
      <ScreenScroll bottomBar={108}>
        <Header backHref="/Sellers" />
        <Rise>
          <ProTitle eyebrow="Drops calendar" title="Feature a drop" body="Featured drops sit at the top of the calendar on their day, and everyone on the waitlist gets a heads-up that morning." />
          <ProGate locked={locked} message="Featured drops are part of Pro. 1 a month is included." cta="Try Pro ›" href="/ProPlans" />
          <View style={{ paddingHorizontal: 16 }}>
            <Label color={color.sub}>Which drop</Label>
            <View accessibilityRole="radiogroup" accessibilityLabel="Drop" style={{ marginTop: 4 }}>
              {DROPS.map((d) => (
                <OptionRow
                  key={d.id}
                  name={d.title}
                  sub={d.meta}
                  selected={drop === d.id}
                  onPress={() => {
                    setDrop(d.id);
                    setDone(false);
                  }}
                  dot="right"
                  minHeight={52}
                />
              ))}
            </View>
          </View>
          <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
              <Label color={color.sub}>December 2026</Label>
              <Text size={12} color={color.sub} accessibilityLiveRegion="polite">
                {locked ? 'Pro: 1 featured drop a month' : done ? '0 left in December' : '1 left in December'}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 8 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {WEEKDAYS.map((w, i) => (
                <Text key={i} size={11} color={color.sub} align="center" style={{ flex: 1 }}>
                  {w}
                </Text>
              ))}
            </View>
            <View accessibilityLabel="Pick a day" style={{ gap: 4, marginTop: 4 }}>
              {WEEKS.map((week, w) => (
                <View key={w} style={{ flexDirection: 'row', gap: 4 }}>
                  {week.map((n, i) => {
                    if (n === null) return <View key={`e${i}`} style={{ flex: 1, height: 40 }} />;
                    const past = n <= PAST_THROUGH;
                    const full = FULL.includes(n);
                    const on = n === day;
                    const off = past || full;
                    return (
                      <Press
                        key={n}
                        pressScale={off ? 1 : undefined}
                        accessibilityLabel={`December ${n}${full ? ', full' : past ? ', past' : ''}`}
                        accessibilityState={{ selected: on, disabled: off }}
                        onPress={() => {
                          if (off) return;
                          setDay(n);
                          setDone(false);
                        }}
                        style={{ flex: 1, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : full ? color.line : past ? 'transparent' : color.surface }}
                      >
                        <Text size={14} color={on ? color.paper : full ? color.sub : past ? '#C4C4BF' : color.ink} style={full ? { textDecorationLine: 'line-through' } : undefined}>
                          {n}
                        </Text>
                      </Press>
                    );
                  })}
                </View>
              ))}
            </View>
            <View style={{ flexDirection: 'row', gap: 14, marginTop: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: color.ink }} />
                <Text size={12} color={color.sub}>
                  Your pick
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: color.line }} />
                <Text size={12} color={color.sub}>
                  Featured slots full
                </Text>
              </View>
            </View>
          </View>
          <Text size={13} lineHeight={1.5} color={color.body} style={{ margin: 14, marginHorizontal: 16 }}>
            Two brands can be featured each day. Your drop is labeled Featured, and shoppers can still filter it out.
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {locked ? (
          <Button title={`Unlock with Pro · ${TRIAL_DAYS} days free`} variant="oxblood" style={{ height: 54, borderRadius: 27 }} onPress={() => router.push('/ProPlans')} />
        ) : (
          <Button title={done ? `Featured on Dec ${day} ✓` : `Feature on Dec ${day}`} style={{ height: 54, borderRadius: 27 }} onPress={() => setDone(true)} />
        )}
      </BottomBar>
    </Screen>
  );
}
