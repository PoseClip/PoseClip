import React, { useState } from 'react';
import { DimensionValue, StyleProp, View, ViewStyle } from 'react-native';
import { Figure, FigureProps } from '@/ui';
import { color } from '@/theme/tokens';

/** Stone backdrop with the dark stage band along the bottom (30% on Pose, 32% on Angles). */
export function StageBackdrop({ floorHeight = '30%', background = color.stone, floor = color.darkStage }: { floorHeight?: DimensionValue; background?: string; floor?: string }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: background }}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: floorHeight, backgroundColor: floor }} />
    </View>
  );
}

/** A figure that fills whatever height its parent gives it, standing on the bottom edge. */
export function FigureFill({ style, ...figure }: Omit<FigureProps, 'height'> & { style?: StyleProp<ViewStyle> }) {
  const [h, setH] = useState(0);
  return (
    <View style={[{ flex: 1, alignItems: 'center', justifyContent: 'flex-end' }, style]} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 ? <Figure height={h} {...figure} /> : null}
    </View>
  );
}

export interface FigureStageProps extends Omit<FigureProps, 'height'> {
  /** Tile background and floor band (the design's photo placeholder). */
  background?: string;
  floor?: string;
  floorHeight?: DimensionValue;
  /** Zoom the figure around a CSS-style origin ("50% 20%") for close-up crops. */
  crop?: { origin: string; scale: number };
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

/**
 * The photo tile the design uses in place of sample photos: stone background,
 * dark floor along the bottom 17 %, the figure standing in the middle 86 %.
 */
export function FigureStage({ background = color.stone, floor = color.darkStage, floorHeight = '17%', crop, style, children, ...figure }: FigureStageProps) {
  return (
    <View style={[{ backgroundColor: background, overflow: 'hidden' }, style]}>
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: floorHeight, backgroundColor: floor }} />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: '9%',
          bottom: '5%',
          left: 0,
          right: 0,
          transform: crop ? [{ scale: crop.scale }] : undefined,
          transformOrigin: crop?.origin,
        }}
      >
        <FigureFill {...figure} />
      </View>
      {children}
    </View>
  );
}
