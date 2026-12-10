import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Figure, FigureProps } from '@/ui';
import { color } from '@/theme/tokens';

/** Placeholder tones for one figure on a toned stage (the design's l.bg / j / tc / p / skin). */
export interface FitTone {
  bg: string;
  /** Jacket and arms. */
  j: string;
  /** Shirt / vee. */
  tc: string;
  /** Trousers. */
  p: string;
  skin: string;
}

export interface FitStageProps {
  tone: FitTone;
  angle?: FigureProps['angle'];
  height: number;
  radius?: number;
  /** Space above the figure (the design's padding-top). */
  padTop?: number;
  /** Figure height as a fraction of the stage. */
  figureScale?: number;
  /** Overlay, e.g. the Angle Proof badge at the top left. */
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * A toned stage with the 16% dark floor and a Figure standing on it, as the
 * Compare columns and Fit Twins rows draw their sample photos (/_blob isn't shipped).
 */
export function FitStage({ tone, angle = 'Front', height, radius = 12, padTop = 18, figureScale = 0.92, children, style }: FitStageProps) {
  return (
    <View accessible={false} style={[{ height, borderRadius: radius, backgroundColor: tone.bg, overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end', paddingTop: padTop }, style]}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '16%', backgroundColor: color.darkStage }} />
      <Figure angle={angle} height={Math.round(height * figureScale)} jacket={tone.j} shirt={tone.tc} trouser={tone.p} skin={tone.skin} />
      {children}
    </View>
  );
}
