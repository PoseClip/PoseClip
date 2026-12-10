import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FigureStage } from '@/components/feed';
import type { AngleName } from './angles';

export interface ClipThumbProps {
  /** Which way the figure stands in the placeholder tile. */
  angle: AngleName | 'Side';
  /** Caption under the tile; defaults to the angle. */
  label?: string;
  /** Prefix the caption with a check (a passed or captured shot). */
  done?: boolean;
  height?: number;
  radius?: number;
  labelColor?: string;
  /** Recorded file, when the real camera produced one. Shown as the toned stage until media rendering lands. */
  uri?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * A recorded clip as a small stone tile with the figure, captioned with its
 * angle (Angle Proof review tiles, Clips thumbnails). Sample media is not
 * included, so the tile always draws the placeholder figure.
 */
export function ClipThumb({ angle, label, done, height = 150, radius = 10, labelColor = color.sub, style }: ClipThumbProps) {
  return (
    <View style={[{ flex: 1, gap: 6 }, style]}>
      <FigureStage angle={angle} floorHeight="16%" style={{ height, borderRadius: radius }} />
      <Label letterSpacing={1.4} color={labelColor}>
        {done ? '✓ ' : ''}
        {label ?? angle}
      </Label>
    </View>
  );
}
