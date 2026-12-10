import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { ShotState } from './useShootTimeline';

export interface ShotListProps {
  shots: { label: string; state: ShotState }[];
  /** Column gap: 5 on the six-angle shoot, 6 on Angle Proof. */
  gap?: number;
  /** Bold the current shot's label (the six-angle shoot does, Angle Proof doesn't). */
  boldNow?: boolean;
  /** Tapping a finished shot reshoots it. Omit for a static list. */
  onPick?: (index: number) => void;
  style?: StyleProp<ViewStyle>;
}

const BAR: Record<ShotState, string> = { done: color.paper, now: color.oxblood, next: '#3E3E3A' };

/** The shot list under the viewfinder: a 2 pt bar and a tracked label per angle. */
export function ShotList({ shots, gap = 5, boldNow = true, onPick, style }: ShotListProps) {
  return (
    <View accessibilityRole="list" accessibilityLabel="Shot list" style={[{ flexDirection: 'row', gap, marginTop: 14, marginHorizontal: 10 }, style]}>
      {shots.map((s, j) => {
        const inner = (
          <>
            <View style={{ height: 2, backgroundColor: BAR[s.state] }} />
            <Label letterSpacing={1} weight={boldNow && s.state === 'now' ? 600 : 400} color={s.state === 'next' ? color.darkMuted : color.paper}>
              {s.label}
            </Label>
          </>
        );
        if (onPick && s.state === 'done') {
          return (
            <Press key={s.label} accessibilityLabel={`Reshoot ${s.label}`} pressScale={0.97} onPress={() => onPick(j)} style={{ flex: 1, gap: 6 }}>
              {inner}
            </Press>
          );
        }
        return (
          <View key={s.label} style={{ flex: 1, gap: 6 }}>
            {inner}
          </View>
        );
      })}
    </View>
  );
}
