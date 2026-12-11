import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

const STAR = 'M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z';

export interface RatingStarsProps {
  /** 0–5. Stars at or below the rounded value are filled ink, the rest gray. */
  rating: number;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** Five small stars as drawn on the product page ("Rated 4.8 out of 5"). */
export function RatingStars({ rating, size = 14, style }: RatingStarsProps) {
  // 4.8 draws four full stars and a grey fifth, as the design does.
  const filled = Math.floor(rating);
  return (
    <View accessibilityRole="image" accessibilityLabel={`Rated ${rating} out of 5`} style={[{ flexDirection: 'row', gap: 2 }, style]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
          <Path d={STAR} fill={i < filled ? color.ink : '#8E8E88'} stroke={color.ink} strokeWidth={1.2} />
        </Svg>
      ))}
    </View>
  );
}

/** Star glyphs as text ("★★★★☆") for review headers. */
export const starText = (stars: number) => '★★★★★'.slice(0, stars) + '☆☆☆☆☆'.slice(0, 5 - stars);

export interface RatingBreakdownProps {
  rating: number;
  /** [stars, percent] from 5 down to 1. */
  dist: readonly (readonly [number, number])[];
  style?: StyleProp<ViewStyle>;
}

/** The big "4.8 · Overall" with a bar per star count. */
export function RatingBreakdown({ rating, dist, style }: RatingBreakdownProps) {
  return (
    <View accessibilityLabel={`${rating} overall. ${dist.map(([n, p]) => `${n} stars ${p} percent`).join(', ')}`} style={[{ flexDirection: 'row', alignItems: 'center', gap: 14 }, style]}>
      <View style={{ width: 86, alignItems: 'center' }}>
        <Text size={44} weight={300} lineHeight={1} accessible={false}>
          {rating.toFixed(1)}
        </Text>
        <Label letterSpacing={1.2} color={color.sub} accessible={false}>
          Overall
        </Label>
      </View>
      <View style={{ flex: 1, gap: 4 }} accessible={false}>
        {dist.map(([n, p]) => (
          <View key={n} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text size={11} style={{ width: 14 }}>
              {n}
            </Text>
            <View style={{ flex: 1, height: 4, backgroundColor: color.line }}>
              <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p}%`, backgroundColor: color.ink }} />
            </View>
            <Text size={11} color={color.sub} align="right" style={{ width: 34 }}>
              {p}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
