import React from 'react';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ToggleRowProps {
  label: string;
  /** Right-hand status, e.g. "Start" / "Done ✓". */
  status: string;
  on: boolean;
  onPress: () => void;
}

/** ProVerify's bordered action row: radius 14, lineStrong outline; green outline and tint when done. */
export function ToggleRow({ label, status, on, onPress }: ToggleRowProps) {
  return (
    <Press
      accessibilityRole="togglebutton"
      accessibilityLabel={label}
      accessibilityState={{ checked: on }}
      pressScale={0.98}
      onPress={onPress}
      style={{ minHeight: 52, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: on ? '#2E6B3A' : color.lineStrong, backgroundColor: on ? '#EEF5EF' : color.paper, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
    >
      <Text size={15} style={{ flex: 1 }}>
        {label}
      </Text>
      <Text size={15}>{status}</Text>
    </Press>
  );
}
