import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface RadioLookRowProps {
  title: string;
  detail: string;
  /** Toned photo placeholder (38 × 48). */
  tone: string;
  selected: boolean;
  onPress: () => void;
}

/** 64 pt radio row: toned look thumb, creator + meta, radio dot at the right (ProPromote). */
export function RadioLookRow({ title, detail, tone, selected, onPress }: RadioLookRowProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={`${title}, ${detail}`}
      accessibilityState={{ selected, checked: selected }}
      pressScale={1}
      onPress={onPress}
      style={{ minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 }}>
        <View style={{ width: 38, height: 48, borderRadius: 6, backgroundColor: tone }} />
        <View style={{ flexShrink: 1 }}>
          <Text size={15}>{title}</Text>
          <Text size={12} color={color.sub}>
            {detail}
          </Text>
        </View>
      </View>
      <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: selected ? 6 : 1.5, borderColor: selected ? color.ink : color.muted }} />
    </Press>
  );
}

export interface StyleCardProps {
  title: React.ReactNode;
  detail: string;
  selected: boolean;
  onPress: () => void;
  accessibilityLabel: string;
  /** The 150 pt preview drawn inside the card. */
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Radio card with a 150 pt preview, title and gray detail; 2 pt ink border when chosen (ProStorefront). */
export function StyleCard({ title, detail, selected, onPress, accessibilityLabel, children, style }: StyleCardProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, checked: selected }}
      pressScale={0.98}
      onPress={onPress}
      style={[{ flex: 1, gap: 6, padding: selected ? 7 : 8, borderRadius: 16, backgroundColor: color.paper, borderWidth: selected ? 2 : 1, borderColor: selected ? color.ink : color.lineStrong }, style]}
    >
      <View style={{ height: 150, borderRadius: 10, overflow: 'hidden' }}>{children}</View>
      {typeof title === 'string' ? <Text size={15}>{title}</Text> : title}
      <Text size={12} color={color.sub}>
        {detail}
      </Text>
    </Press>
  );
}

/** Soft gray status note (role=status), with optional green "done" outline. */
export function StatusNote({ children, tone = 'gray', style }: { children: React.ReactNode; tone?: 'gray' | 'success'; style?: StyleProp<ViewStyle> }) {
  const ok = tone === 'success';
  return (
    <View accessibilityLiveRegion="polite" style={[{ marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: ok ? color.paper : color.surface, borderWidth: ok ? 1 : 0, borderColor: color.success }, style]}>
      <Text size={ok ? 14 : 13} lineHeight={ok ? 1.45 : 1.5} color={ok ? '#1F5A38' : color.ink}>
        {children}
      </Text>
    </View>
  );
}
