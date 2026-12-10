import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Ellipse, Path, Rect } from 'react-native-svg';
import { color } from '@/theme/tokens';

export interface WalkFigureProps {
  /** Stage height; the figure fills it and stands on its bottom edge. */
  height: number;
  /** Scale around the bottom center, as the clip's model walks toward the camera (0.62 → 1.04). */
  scale?: number;
  /** Mirror left-right on alternate steps. */
  flip?: boolean;
  /** Coat, turtleneck, trouser, shoe and skin colors. */
  jacket?: string;
  shirt?: string;
  trouser?: string;
  shoe?: string;
  skin?: string;
  /** Long hair, design #3A2418. */
  hair?: string;
  style?: StyleProp<ViewStyle>;
}

const circle = (x: number, y: number) => `M${x - 6} ${y} a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0`;

/** design/Runway.dc.html WALK: legs from under a knee-length coat, arms swinging. */
const WALK = {
  legs: 'M66 300 L100 300 L78 448 L56 444 Z M100 300 L134 300 L150 444 L126 450 Z',
  shoes: 'M46 444 h32 v8 h-34 Z M122 448 h34 v8 h-32 Z',
  arms: 'M62 78 L40 230 L52 236 L78 120 Z M138 78 L156 236 L144 240 L122 120 Z',
  hands: `${circle(46, 242)} ${circle(150, 248)}`,
};

/**
 * The walking model of a runway clip, drawn as the design draws it: a long
 * coat to below the knee over a turtleneck, center seam, long hair. Scaled
 * from its feet and mirrored every other step so it reads as a stride.
 */
export function WalkFigure({ height, scale = 1, flip, jacket = '#6E1E24', shirt = '#151515', trouser = '#1E1E1E', shoe = '#0E0E0E', skin = color.figureSkin, hair = '#3A2418', style }: WalkFigureProps) {
  const width = (height * 200) / 480;
  return (
    <View pointerEvents="none" accessible={false} style={[{ alignItems: 'center', justifyContent: 'flex-end', height, transform: [{ scale }], transformOrigin: '50% 100%' }, style]}>
      <View style={{ transform: [{ scaleX: flip ? -1 : 1 }] }}>
        <Svg width={width} height={height} viewBox="0 0 200 480" aria-hidden>
          <Path d={WALK.legs} fill={trouser} />
          <Path d={WALK.shoes} fill={shoe} />
          <Rect x="93" y="48" width="14" height="20" fill={skin} />
          <Path d="M84 58 Q100 52 116 58 L118 92 L82 92 Z" fill={shirt} />
          <Path d="M60 76 Q100 62 140 76 L156 330 L44 330 Z" fill={jacket} />
          <Path d="M90 74 L100 130 L110 74 Z" fill={shirt} />
          <Path d="M100 130 L100 330" stroke="rgba(0,0,0,.3)" strokeWidth={1.2} />
          <Path d={WALK.arms} fill={jacket} />
          <Path d={WALK.hands} fill={skin} />
          <Ellipse cx="100" cy="34" rx="14" ry="17" fill={skin} />
          <Path d="M84 36 Q82 12 100 12 Q118 12 116 36 L118 60 L112 46 Q110 22 100 22 Q90 22 88 46 L82 60 Z" fill={hair} />
        </Svg>
      </View>
    </View>
  );
}
