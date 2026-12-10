import React, { useState } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { color } from '@/theme/tokens';
import type { ProofAngle } from './angles';

export interface GhostOutlineProps {
  angle: ProofAngle;
  opacity?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * The dashed white outline the Angle Proof shooter steps into, turned to the
 * set shot like the figure. Fills its parent's height, standing on its bottom edge.
 */
export function GhostOutline({ angle, opacity = 1, style }: GhostOutlineProps) {
  const [h, setH] = useState(0);
  const t = angle === 'Side' ? { scaleX: 0.55, rotation: 0, x: 0 } : angle === 'Back' ? { scaleX: -1, rotation: 0, x: 0 } : angle === 'Walk' ? { scaleX: 1, rotation: -3, x: -8 } : { scaleX: 1, rotation: 0, x: 0 };
  return (
    <View pointerEvents="none" style={[{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', opacity }, style]} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 ? (
        <Svg width={(h * 200) / 480} height={h} viewBox="0 0 200 480" aria-hidden>
          <G transform={`translate(${t.x} 0) translate(100 432) rotate(${t.rotation}) scale(${t.scaleX} 1) translate(-100 -432)`} fill="none" stroke={color.paper} strokeWidth={2.5} strokeDasharray="7 6" strokeLinejoin="round">
            <Circle cx="100" cy="32" r="22" />
            <Path d="M66 76 Q100 64 134 76 L148 232 L136 236 L132 252 L138 452 L106 452 L100 260 L94 452 L62 452 L68 252 L64 236 L52 232 Z" />
          </G>
        </Svg>
      ) : null}
    </View>
  );
}
