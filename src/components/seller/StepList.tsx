import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface SetupStep {
  title: string;
  body: string;
  cta: string;
  /** Route the CTA opens; without one the CTA marks the step done in place. */
  href?: Href;
}

/** 32 pt numbered badge: outlined number, or ink fill with ✓ when done. */
export function StepBadge({ n, done }: { n: number; done: boolean }) {
  return (
    <View
      accessible={false}
      style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? color.ink : 'transparent', borderWidth: done ? 0 : 1, borderColor: color.ink }}
    >
      <Text size={14} color={done ? color.paper : color.ink}>
        {done ? '✓' : String(n)}
      </Text>
    </View>
  );
}

/** 38 pt ink pill used as a step's CTA. */
export function StepCta({ label, onPress, link }: { label: string; onPress: () => void; link?: boolean }) {
  return (
    <Press accessibilityRole={link ? 'link' : 'button'} onPress={onPress} style={{ alignSelf: 'flex-start', height: 38, paddingHorizontal: 16, borderRadius: 19, backgroundColor: color.ink, justifyContent: 'center' }}>
      <Label color={color.paper}>{label}</Label>
    </Press>
  );
}

/**
 * Numbered setup steps (SellerSetup): badge, title, body and, while not done,
 * a CTA that opens the step's route or calls `onComplete(i)`.
 */
export function StepList({ steps, done, onComplete }: { steps: SetupStep[]; done: boolean[]; onComplete: (index: number) => void }) {
  const router = useRouter();
  return (
    <View accessibilityRole="list" style={{ paddingHorizontal: 16 }}>
      {steps.map((s, i) => {
        const d = !!done[i];
        return (
          <View key={s.title} style={{ flexDirection: 'row', gap: 12, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <View style={{ width: 36 }}>
              <StepBadge n={i + 1} done={d} />
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <Text size={16} weight={500} accessibilityLabel={`Step ${i + 1}, ${s.title}${d ? ', done' : ''}`}>
                {s.title}
              </Text>
              <Text size={13} lineHeight={1.45} color={color.body}>
                {s.body}
              </Text>
              {!d ? <StepCta label={s.cta} link={!!s.href} onPress={() => (s.href ? router.push(s.href) : onComplete(i))} /> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}
