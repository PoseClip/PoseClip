import React from 'react';
import { View } from 'react-native';
import { Press } from './Press';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ToastProps {
  message: string;
  /** Optional trailing action, e.g. "Change" or "Undo". */
  actionLabel?: string;
  onAction?: () => void;
  /** Distance from the bottom. Design: 124 pt when a tab bar is present. */
  bottom?: number;
}

/** Dark pill toast from the design ("Saved to Wishlist · Change"). */
export function Toast({ message, actionLabel, onAction, bottom = 124 }: ToastProps) {
  const inner = (
    <View style={{ minHeight: 48, paddingHorizontal: 16, borderRadius: 24, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <Text size={13} color={color.paper} style={{ flex: 1 }}>
        {message}
      </Text>
      {actionLabel ? (
        <Label letterSpacing={1.2} color={color.ember}>
          {actionLabel}
        </Label>
      ) : null}
    </View>
  );
  return (
    <View accessibilityLiveRegion="polite" style={{ position: 'absolute', left: 16, right: 16, bottom, zIndex: 55 }}>
      {onAction ? (
        <Press pressScale={0.98} onPress={onAction} accessibilityLabel={`${message}. ${actionLabel ?? ''}`}>
          {inner}
        </Press>
      ) : (
        inner
      )}
    </View>
  );
}
