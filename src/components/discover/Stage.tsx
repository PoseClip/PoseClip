import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Figure, FigureProps } from '@/ui';
import { color } from '@/theme/tokens';

/** Jacket / shirt / trouser / skin colors of one sample look, as the design files list them. */
export interface Palette {
  j: string;
  tc?: string;
  p: string;
  skin: string;
  bg: string;
  floor?: string;
}

export interface StageProps {
  /** Colors of the look and its backdrop. */
  look: Palette;
  height: number;
  width?: number | `${number}%`;
  radius?: number;
  /** Floor band height as a fraction of the stage (design: 15–17%). */
  floorPct?: number;
  /** Figure inset from the top / bottom as a fraction of the stage. */
  figureTop?: number;
  figureBottom?: number;
  angle?: FigureProps['angle'];
  /** Overlays (badges, bars) drawn above the figure. */
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * The toned block the design uses in place of sample photos: a backdrop,
 * a dark floor band and the placeholder Figure standing on it.
 * Search tiles, Occasion cards, Built-like-me thumbnails and Activity thumbs all use it.
 */
export function Stage({ look, height, width, radius = 0, floorPct = 0.17, figureTop = 0.09, figureBottom = 0.05, angle = 'Front', children, style }: StageProps) {
  const figureH = Math.round(height * (1 - figureTop - figureBottom));
  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[{ height, width: width ?? '100%', borderRadius: radius, backgroundColor: look.bg, overflow: 'hidden' }, style]}
    >
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${Math.round(floorPct * 100)}%`, backgroundColor: look.floor ?? color.darkStage }} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: `${Math.round(figureTop * 100)}%`, bottom: `${Math.round(figureBottom * 100)}%`, alignItems: 'center', justifyContent: 'flex-end' }}>
        <Figure height={figureH} angle={angle} jacket={look.j} shirt={look.tc ?? look.j} trouser={look.p} skin={look.skin} />
      </View>
      {children}
    </View>
  );
}
