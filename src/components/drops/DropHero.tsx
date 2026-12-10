import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * The drop's 380 pt stage (design/DropLive): stone backdrop, dark floor band,
 * the outlined sample figure and the status badge top-left
 * ("Drops at 10:00 AM" on ink, "● Live now" blinking oxblood/orange once a second).
 */
export function DropHero({ live, blink, waitingLabel = 'Drops at 10:00 AM', height = 380 }: { live: boolean; blink?: boolean; waitingLabel?: string; height?: number }) {
  return (
    <View style={{ height, backgroundColor: color.stone, overflow: 'hidden' }}>
      <View accessible={false} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '18%', backgroundColor: color.darkStage }} />
      <View accessible={false} style={{ position: 'absolute', top: 30, left: 0, right: 0, alignItems: 'center' }}>
        <Svg width={160} height={330} viewBox="0 0 160 330" fill="#F4F4F2" stroke={color.ink} strokeWidth={1.3}>
          <Circle cx="80" cy="34" r="22" />
          <Path d="M40 70 Q80 58 120 70 L132 200 L108 202 L104 320 L86 320 L80 210 L74 320 L56 320 L52 202 L28 200 Z" />
        </Svg>
      </View>
      <View
        accessibilityLiveRegion="polite"
        style={{
          position: 'absolute',
          top: 14,
          left: 14,
          height: 28,
          paddingHorizontal: 12,
          borderRadius: 14,
          justifyContent: 'center',
          backgroundColor: live ? (blink ? color.oxblood : color.warning) : color.ink,
        }}
      >
        <Label color={color.paper}>{live ? '● Live now' : waitingLabel}</Label>
      </View>
    </View>
  );
}
