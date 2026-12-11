import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export type TimelineState = 'done' | 'current' | 'todo';

export interface TimelineStep {
  label: string;
  /** Date at the right (Orders) or the 12 pt line under the label (TrackPackage). */
  meta?: string;
  state?: TimelineState;
}

export interface TimelineProps {
  steps: TimelineStep[];
  /**
   * progress: Ordered → Delivered steps with done/current/todo dots and dates at the right (Orders card).
   * history: newest first, every dot ink except the first (oxblood), meta under the label (TrackPackage).
   */
  variant?: 'progress' | 'history';
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

function Dot({ state, first, variant }: { state: TimelineState; first: boolean; variant: 'progress' | 'history' }) {
  if (variant === 'history') return <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 4, backgroundColor: first ? color.oxblood : color.ink }} />;
  if (state === 'done') return <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 4, backgroundColor: color.ink }} />;
  if (state === 'current') return <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 4, borderWidth: 2, borderColor: color.oxblood, backgroundColor: color.paper }} />;
  return <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 4, borderWidth: 1.5, borderColor: '#B9B9B5' }} />;
}

/** Vertical list of dots joined by 1.5 pt lines, as on the Orders card and the tracking history. */
export function Timeline({ steps, variant = 'progress', accessibilityLabel, style }: TimelineProps) {
  return (
    <View accessibilityRole="list" accessibilityLabel={accessibilityLabel} style={style}>
      {steps.map((s, i) => {
        const state = s.state ?? 'done';
        const last = i === steps.length - 1;
        const lineColor = variant === 'progress' && state === 'done' ? color.ink : color.lineStrong;
        return (
          <View key={`${s.label}-${i}`} accessible accessibilityLabel={`${s.label}${s.meta ? `, ${s.meta}` : ''}${variant === 'progress' ? `, ${state === 'done' ? 'done' : state === 'current' ? 'in progress' : 'not yet'}` : ''}`} style={{ flexDirection: 'row', gap: 10, minHeight: variant === 'progress' ? 40 : 58 }}>
            <View style={{ width: 22, alignItems: 'center' }}>
              <Dot state={state} first={i === 0} variant={variant} />
              {!last ? <View style={{ flex: 1, width: 1.5, minHeight: variant === 'progress' ? 24 : 0, backgroundColor: lineColor }} /> : null}
            </View>
            {variant === 'progress' ? (
              <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                <Text size={14} color={state === 'todo' ? color.placeholder : color.ink}>
                  {s.label}
                </Text>
                {s.meta ? (
                  <Text size={12} color={color.sub}>
                    {s.meta}
                  </Text>
                ) : null}
              </View>
            ) : (
              <View style={{ flex: 1, gap: 2, paddingBottom: 12 }}>
                <Text size={15} weight={i === 0 ? 500 : 400}>
                  {s.label}
                </Text>
                {s.meta ? (
                  <Text size={12} color={color.sub}>
                    {s.meta}
                  </Text>
                ) : null}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}
