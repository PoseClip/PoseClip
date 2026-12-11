import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** The oxblood "LIVE" badge with its white dot (24 pt, 4 pt corners). */
export function LiveBadge({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityLabel="Live" style={[{ height: 24, paddingHorizontal: 9, borderRadius: 4, backgroundColor: color.oxblood, flexDirection: 'row', alignItems: 'center', gap: 6 }, style]}>
      <View accessible={false} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: color.paper }} />
      <Text size={11} weight={600} letterSpacing={1.2} color={color.paper}>
        LIVE
      </Text>
    </View>
  );
}

/** A translucent dark 24 pt pill beside the badge: "1,284 watching". */
export function LivePill({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height: 24, paddingHorizontal: 9, borderRadius: 4, backgroundColor: 'rgba(0,0,0,.45)', justifyContent: 'center' }, style]}>
      <Text size={12} color={color.paper} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}
