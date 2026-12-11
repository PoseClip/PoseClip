import React, { useEffect, useState } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press, ANGLES, AngleName, FigureProps } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FigureStage } from './FeedStage';

/**
 * Steps through the six angles every `ms` while `playing` (the design cycles
 * `a` every 1100 ms). Returns the index and a setter for manual picks.
 */
export function useAngleCycle(playing: boolean, ms = 1100, start = 0) {
  const [i, setI] = useState(start);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % ANGLES.length), ms);
    return () => clearInterval(t);
  }, [playing, ms]);
  return [i, setI] as const;
}

export interface AngleStripProps {
  /** Index 0–5 of the angle showing. */
  active: number;
  onPick: (index: number) => void;
  /** Figure colors for the thumbnails. */
  figure?: Omit<FigureProps, 'angle' | 'height'>;
  /** Thumb height. Design: 84. */
  height?: number;
  /** Show the angle names under the thumbs. */
  labels?: boolean;
  labelColor?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The six-angle strip from the Angles page: Front · Walk · Sit · 3/4 · Back ·
 * Detail thumbnails (6 pt radius, white inset ring on the active one) with
 * tracked labels beneath. Picking a thumb is a radio choice.
 */
export function AngleStrip({ active, onPick, figure, height = 84, labels = true, labelColor = '#D6D6D1', style }: AngleStripProps) {
  return (
    <View style={[{ gap: 10 }, style]}>
      <View accessibilityRole="radiogroup" accessibilityLabel="Angles" style={{ flexDirection: 'row', gap: 3, paddingHorizontal: 10 }}>
        {ANGLES.map((a: AngleName, i) => {
          const on = i === active;
          return (
            <Press key={a} accessibilityRole="radio" accessibilityLabel={`Show ${a}`} accessibilityState={{ selected: on, checked: on }} pressScale={0.97} onPress={() => onPick(i)} style={{ flex: 1, height }}>
              <FigureStage angle={a} floor="#4A4946" style={{ flex: 1, borderRadius: 6 }} {...figure}>
                {on ? <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderRadius: 6, borderWidth: 2, borderColor: color.paper }} /> : null}
              </FigureStage>
            </Press>
          );
        })}
      </View>
      {labels ? (
        <View style={{ flexDirection: 'row', gap: 3, paddingHorizontal: 10 }}>
          {ANGLES.map((a) => (
            <Label key={a} letterSpacing={1} color={labelColor} align="center" style={{ flex: 1 }}>
              {a}
            </Label>
          ))}
        </View>
      ) : null}
    </View>
  );
}
