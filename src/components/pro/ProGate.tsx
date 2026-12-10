import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Icon, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useSession } from '@/state/session';

/** True when the session (or an explicit ?plan= preview) is not on Pro. */
export function useProLocked(planParam?: string) {
  const plan = useSession((s) => s.plan);
  return (planParam ?? plan) !== 'Pro';
}

export interface ProGateProps {
  /** The locked copy, e.g. "Featured drops are part of Pro. 1 a month is included." */
  message: string;
  /** Right-hand link label. */
  cta?: string;
  href?: Href;
  /** Override the session check (for ?plan= previews). */
  locked?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The blush "part of Pro" banner with a lock. Renders nothing when the
 * session is on Pro; otherwise taps through to the plans (/ProPlans).
 */
export function ProGate({ message, cta = 'See Pro plans', href = '/ProPlans', locked, style }: ProGateProps) {
  const router = useRouter();
  const sessionLocked = useProLocked();
  if (!(locked ?? sessionLocked)) return null;
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${message} ${cta.replace(' ›', '')}`}
      onPress={() => router.push(href)}
      style={[{ marginHorizontal: 16, marginBottom: 14, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: '#FBEDE8', flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}
    >
      <Icon name="lock" size={14} color={color.oxblood} strokeWidth={1.6} />
      <View style={{ flex: 1 }}>
        <Text size={13} lineHeight={1.4} color={color.oxblood}>
          {message}
        </Text>
      </View>
      <Label letterSpacing={1.2} color={color.oxblood}>
        {cta}
      </Label>
    </Press>
  );
}
