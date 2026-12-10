import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Figure, FigureProps } from '@/ui';

export interface WalkFigureProps extends Omit<FigureProps, 'angle' | 'height'> {
  /** Stage height; the figure fills it and stands on its bottom edge. */
  height: number;
  /** Scale around the bottom center, as the clip's model walks toward the camera (0.62 → 1.04). */
  scale?: number;
  /** Mirror left-right on alternate steps. */
  flip?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The walking model of a runway clip: the kit's Walk figure, scaled from
 * its feet and mirrored every other step so it reads as a stride.
 */
export function WalkFigure({ height, scale = 1, flip, style, ...figure }: WalkFigureProps) {
  return (
    <View pointerEvents="none" accessible={false} style={[{ alignItems: 'center', justifyContent: 'flex-end', height, transform: [{ scale }], transformOrigin: '50% 100%' }, style]}>
      <View style={{ transform: [{ scaleX: flip ? -1 : 1 }] }}>
        <Figure angle="Walk" height={height} {...figure} />
      </View>
    </View>
  );
}
