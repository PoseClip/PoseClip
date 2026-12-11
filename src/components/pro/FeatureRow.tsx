import React from 'react';
import { View } from 'react-native';
import { Icon } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Header of the Free / Pro comparison: 11 pt labels over an ink rule. */
export function CompareHead({ onDark }: { onDark?: boolean }) {
  const c = onDark ? color.darkText : color.sub;
  return (
    <View style={{ flexDirection: 'row', gap: 8, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: onDark ? color.paper : color.ink }}>
      <Label color={c} style={{ flex: 1 }}>
        Compare
      </Label>
      <Label color={c} style={{ width: 64 }}>
        Free
      </Label>
      <Label color={c} style={{ width: 72 }}>
        Pro
      </Label>
    </View>
  );
}

/** One comparison line: label, Free value (muted when "—"), Pro value. */
export function CompareRow({ label, free, pro }: { label: string; free: string; pro: string }) {
  return (
    <View accessible accessibilityLabel={`${label}. Free: ${free === '—' ? 'not included' : free}. Pro: ${pro}.`} style={{ flexDirection: 'row', gap: 8, alignItems: 'center', minHeight: 44, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <Text size={14} style={{ flex: 1 }}>
        {label}
      </Text>
      <Text size={13} color={free === '—' ? color.muted : color.ink} style={{ width: 64 }}>
        {free}
      </Text>
      <Text size={13} style={{ width: 72 }}>
        {pro}
      </Text>
    </View>
  );
}

export interface FeatureRowProps {
  label: string;
  /** Right-hand value ("10% for 90 days, then 20%"). */
  value?: string;
  /** check = included, lock = needs Pro, none = plain line. */
  mark?: 'check' | 'lock' | 'none';
  onDark?: boolean;
}

/** A feature line with a hairline below, optionally marked included (check) or locked. */
export function FeatureRow({ label, value, mark = 'none', onDark }: FeatureRowProps) {
  const fg = onDark ? color.paper : color.ink;
  return (
    <View
      accessible
      accessibilityLabel={`${label}${value ? `, ${value}` : ''}${mark === 'lock' ? ', needs Pro' : mark === 'check' ? ', included' : ''}`}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: onDark ? color.body : color.line }}
    >
      {mark !== 'none' ? <Icon name={mark} size={16} color={mark === 'lock' ? color.muted : fg} /> : null}
      <Text size={15} color={fg} style={{ flex: 1 }}>
        {label}
      </Text>
      {value ? (
        <Text size={15} color={fg} align="right" style={{ flexShrink: 1 }}>
          {value}
        </Text>
      ) : null}
    </View>
  );
}
