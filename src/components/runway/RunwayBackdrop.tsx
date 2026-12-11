import React from 'react';
import { View } from 'react-native';
import Svg, { Ellipse, Polygon, Rect, G, Circle } from 'react-native-svg';

/**
 * The runway stage behind the clip (design/Runway.dc.html): a spotlight
 * ellipse, the catwalk running to the bottom edge, two rows of audience
 * shapes and five house lights. Drawn on the design's 390 × 844 grid and
 * scaled to fill the screen, anchored to the bottom.
 */
export function RunwayBackdrop({ background = '#0C0C0B' }: { background?: string }) {
  return (
    <View pointerEvents="none" accessible={false} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: background }}>
      <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice">
        <Ellipse cx="195" cy="250" rx="170" ry="120" fill="#1B1B19" />
        <Polygon points="160,300 230,300 390,844 0,844" fill="#2A2926" />
        <Polygon points="190,300 200,300 230,844 160,844" fill="#33322E" />
        <G fill="#161615">
          <Rect x="0" y="330" width="120" height="16" rx="8" />
          <Rect x="0" y="380" width="96" height="18" rx="9" />
          <Rect x="0" y="440" width="70" height="20" rx="10" />
          <Rect x="270" y="330" width="120" height="16" rx="8" />
          <Rect x="294" y="380" width="96" height="18" rx="9" />
          <Rect x="320" y="440" width="70" height="20" rx="10" />
        </G>
        <G fill="#F5F2EA" opacity={0.85}>
          <Circle cx="60" cy="120" r="2" />
          <Circle cx="130" cy="96" r="2" />
          <Circle cx="195" cy="88" r="2" />
          <Circle cx="260" cy="96" r="2" />
          <Circle cx="330" cy="120" r="2" />
        </G>
      </Svg>
    </View>
  );
}
