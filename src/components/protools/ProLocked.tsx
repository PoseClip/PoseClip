import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { Press, Icon } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The design's blush tint behind locked Pro notices. */
export const PRO_TINT = '#FBEDE8';

/** Small filled oxblood "PRO" tag (20 pt tall). */
export function ProTag({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height: 20, paddingHorizontal: 8, borderRadius: 10, backgroundColor: color.oxblood, justifyContent: 'center', alignSelf: 'center' }, style]}>
      <Text size={11} weight={500} letterSpacing={1.2} color={color.paper}>
        PRO
      </Text>
    </View>
  );
}

/**
 * Locked-state banner for Free sellers: lock, one line of copy, "Try Pro ›".
 * The whole banner links to /ProPlans.
 */
export function ProLocked({ message, action = 'Try Pro ›', style }: { message: string; action?: string; style?: StyleProp<ViewStyle> }) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${message} ${action.replace(' ›', '')}`}
      pressScale={0.98}
      onPress={() => router.push('/ProPlans')}
      style={[{ marginHorizontal: 16, marginBottom: 14, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: PRO_TINT, flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}
    >
      <Icon name="lock" size={14} color={color.oxblood} strokeWidth={1.6} />
      <Text size={13} lineHeight={1.4} color={color.oxblood} style={{ flex: 1 }}>
        {message}
      </Text>
      <Label letterSpacing={1.2} color={color.oxblood}>
        {action}
      </Label>
    </Press>
  );
}
