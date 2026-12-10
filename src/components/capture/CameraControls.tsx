import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface CameraControlsProps {
  left?: React.ReactNode;
  center: React.ReactNode;
  right?: React.ReactNode;
  /** Side padding. Capture: 28. */
  sidePadding?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Bottom row of a capture screen: a control each side and the shutter in the
 * middle, vertically centered in whatever is left and clear of the home indicator.
 */
export function CameraControls({ left, center, right, sidePadding = 28, style }: CameraControlsProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[{ flex: 1, minHeight: 74 + Math.max(insets.bottom, 34), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: sidePadding, paddingBottom: Math.max(insets.bottom, 34) }, style]}>
      <View style={{ minWidth: 64, alignItems: 'flex-start' }}>{left}</View>
      {center}
      <View style={{ minWidth: 64, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}
