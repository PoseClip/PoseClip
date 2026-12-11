import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Clip, effLen, round1 } from './model';
import { HStrip } from './bits';

export interface TimelineProps {
  clips: readonly Clip[];
  selected: number;
  onPick: (index: number) => void;
  /** Clip under the playhead while playing; drawn with an ink hairline. */
  playhead?: number;
}

/**
 * "Clips in order": one segment per clip, 22 pt per second (52 pt minimum),
 * showing its angle and effective length ("3s · 2×"). The selected segment is ink.
 */
export function Timeline({ clips, selected, onPick, playhead }: TimelineProps) {
  return (
    <HStrip accessibilityRole="radiogroup" accessibilityLabel="Clips in order" style={{ marginTop: 8 }} contentContainerStyle={{ paddingHorizontal: 14, gap: 3 }}>
      {clips.map((c, i) => {
        const on = i === selected;
        const len = round1(effLen(c));
        const lenText = `${len}s${c.speed !== 1 ? ` · ${c.speed}×` : ''}`;
        return (
          <Press
            key={c.id}
            accessibilityRole="radio"
            accessibilityLabel={`${c.label}, ${len} seconds`}
            accessibilityState={{ selected: on, checked: on }}
            onPress={() => onPick(i)}
            pressScale={0.98}
            style={{
              width: Math.max(52, Math.round(len * 22)),
              minHeight: 44,
              paddingVertical: 4,
              paddingHorizontal: 8,
              borderRadius: 8,
              borderWidth: 2,
              borderColor: on ? color.ink : playhead === i ? color.lineStrong : 'transparent',
              backgroundColor: on ? color.ink : color.field,
              justifyContent: 'center',
              gap: 1,
            }}
          >
            {/* Centered like the design's button text; the label may run into the side padding so "Detail" fits a 52 pt segment. */}
            <Text size={11} letterSpacing={0.8} uppercase align="center" color={on ? color.paper : color.ink} numberOfLines={1} style={{ marginHorizontal: -10 }}>
              {c.label}
            </Text>
            <Text size={11} align="center" color={on ? color.paper : color.ink} style={{ opacity: 0.75, marginHorizontal: -10 }} numberOfLines={1}>
              {lenText}
            </Text>
          </Press>
        );
      })}
      <View style={{ width: 11 }} />
    </HStrip>
  );
}
