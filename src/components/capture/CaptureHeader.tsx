import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface CaptureHeaderProps {
  /** Tracked 11 pt title: "Look 08 · Shoot". */
  title: string;
  /** Where Close goes when there is nothing to pop back to (the design's target). */
  closeFallback: Href;
  closeLabel?: string;
  right?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * The dark camera header: Close at the left (pops the modal, or goes to the
 * design's target when the screen was opened directly), the look title in the
 * middle, a 44 pt slot at the right. Starts at the top inset, never 59 pt.
 */
export function CaptureHeader({ title, closeFallback, closeLabel = 'Close', right, style }: CaptureHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace(closeFallback);
  };
  return (
    <View style={[{ paddingTop: insets.top, paddingHorizontal: 8, paddingBottom: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, style]}>
      <Press accessibilityLabel={closeLabel} onPress={close} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="close" size={20} color={color.paper} strokeWidth={1.4} />
      </Press>
      <Label letterSpacing={3} color={color.paper} style={{ flex: 1 }} align="center">
        {title}
      </Label>
      <View style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>{right}</View>
    </View>
  );
}

/** The flip-camera button for the header's right slot. */
export function FlipCameraButton({ front, onPress, disabled }: { front: boolean; onPress: () => void; disabled?: boolean }) {
  return (
    <Press accessibilityLabel="Flip camera" accessibilityState={{ selected: front }} disabled={disabled} haptic="selection" onPress={onPress} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="flipCamera" size={20} color={color.paper} strokeWidth={1.4} />
    </Press>
  );
}
