import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Field, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { RadioRow } from '@/components/settings';

/**
 * Appeal a decision (design/Appeal.dc.html).
 * The removed look, a reason radiogroup, "Tell us more", an optional photo or receipt,
 * Send appeal → "Appeal sent" with a three-step timeline and Back to account status.
 * No search params.
 */
const REASONS = ['I was wearing the tagged piece', 'The post doesn’t break this rule', 'Someone else posted it, not me', 'Something else'];
const STEPS: [string, string, 0 | 1 | 2][] = [
  ['Appeal received', 'Dec 1, 4:31 PM', 2],
  ['In review', 'A moderator is looking now', 1],
  ['Decision', 'Usually within 3 days', 0],
];

export default function AppealScreen() {
  const router = useRouter();
  const [pick, setPick] = useState(0);
  const [more, setMore] = useState('');
  const [up, setUp] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <Screen>
      <Header backHref="/AccountStatus" />
      {!sent ? (
        <ScreenScroll form>
          <Rise>
            <ScreenTitle title="Appeal" />
            <View style={{ padding: 16, gap: 16 }}>
              <View style={{ flexDirection: 'row', gap: 12, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <View style={{ width: 56, height: 72, backgroundColor: color.stone }} />
                <View style={{ flex: 1, gap: 3 }}>
                  <Text size={15} weight={500}>
                    Look 31 removed
                  </Text>
                  <Text size={13} color={color.body}>
                    Rule: Tag honestly. We found a tag for Maison Verre that didn’t match the piece worn.
                  </Text>
                </View>
              </View>
              <View accessibilityRole="radiogroup" accessibilityLabel="Why should we look again">
                <Label color={color.sub} style={{ marginBottom: 4 }}>
                  Why should we look again?
                </Label>
                {REASONS.map((r, i) => (
                  <RadioRow key={r} label={r} selected={pick === i} onPress={() => setPick(i)} dot="solid" minHeight={48} size={14} />
                ))}
              </View>
              <Field label="Tell us more" value={more} onChangeText={setMore} multiline numberOfLines={4} placeholder="The blazer is Maison Verre, bought in October. I can share the receipt." textAlignVertical="top" style={{ height: 'auto', minHeight: 100, paddingTop: 10, lineHeight: 22, borderBottomColor: color.ink }} />
              <Press accessibilityState={{ selected: up }} accessibilityLabel={up ? 'receipt.jpg added. Tap to remove' : 'Add a photo or receipt'} onPress={() => setUp((v) => !v)} style={{ height: 52, borderRadius: 26, borderWidth: 1, borderStyle: 'dashed', borderColor: color.ink, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }}>
                <Label letterSpacing={2}>{up ? 'receipt.jpg added ✓ · tap to remove' : 'Add a photo or receipt'}</Label>
              </Press>
              <Button title="Send appeal" onPress={() => setSent(true)} style={{ height: 54, borderRadius: 27 }} />
              <Text size={12} color={color.sub} align="center">
                A person, not a machine, reviews every appeal.
              </Text>
            </View>
          </Rise>
        </ScreenScroll>
      ) : (
        <ScreenScroll>
          <Rise>
            <ScreenTitle title="Appeal sent" />
            <View style={{ padding: 16 }} accessibilityLiveRegion="polite">
              <Text size={15} lineHeight={1.55} style={{ marginBottom: 14 }}>
                We’ll reply in Activity and by email, usually within 3 days.
              </Text>
              <View accessibilityRole="list">
                {STEPS.map(([label, meta, st], i) => (
                  <View key={label} style={{ flexDirection: 'row', gap: 10, minHeight: 58 }}>
                    <View style={{ width: 22, alignItems: 'center' }}>
                      <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 4, backgroundColor: st === 2 ? color.ink : 'transparent', borderWidth: st === 2 ? 0 : st === 1 ? 2 : 1.5, borderColor: st === 1 ? color.oxblood : '#B9B9B5' }} />
                      {i < STEPS.length - 1 ? <View style={{ flex: 1, width: 1.5, backgroundColor: color.lineStrong }} /> : null}
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text size={15} color={st ? color.ink : color.placeholder}>
                        {label}
                      </Text>
                      <Text size={12} color={color.sub}>
                        {meta}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
              <Button title="Back to account status" onPress={() => router.navigate('/AccountStatus')} style={{ height: 54, borderRadius: 27, marginTop: 12 }} />
            </View>
          </Rise>
        </ScreenScroll>
      )}
    </Screen>
  );
}
