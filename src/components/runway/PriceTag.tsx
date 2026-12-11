import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** A read-only 28 pt price tag over a clip: "Oxblood coat $1,450" in a thin white outline. */
export function PriceTag({ label, style }: { label: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height: 28, paddingHorizontal: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,.4)', alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text size={11} color={color.paper} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

/** A row of price tags with the design's 6 pt gap. */
export function PriceTagRow({ labels, style }: { labels: string[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityRole="list" style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }, style]}>
      {labels.map((l) => (
        <PriceTag key={l} label={l} />
      ))}
    </View>
  );
}
