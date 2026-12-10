import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href } from 'expo-router';
import { Skeleton, EmptyState } from '@/ui';

/**
 * Loading the feed (design/AppStates.dc.html): gray shapes where the look,
 * maker and caption will be, shimmering until the first clip loads.
 * Fill the area between the header and the tab bar with it.
 */
export function FeedSkeleton({ style, dark }: { style?: StyleProp<ViewStyle>; dark?: boolean }) {
  return (
    <View accessibilityLabel="Loading the feed" accessibilityLiveRegion="polite" style={[{ flex: 1, paddingHorizontal: 14, gap: 10 }, style]}>
      <View style={{ flex: 1 }}>
        <Skeleton height={0} radius={16} dark={dark} style={{ flex: 1, height: undefined }} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Skeleton width={32} height={32} radius={16} dark={dark} />
        <Skeleton height={12} radius={8} dark={dark} style={{ flex: 1, width: undefined }} />
      </View>
      <Skeleton width="70%" height={10} radius={8} dark={dark} />
      <Skeleton width="45%" height={10} radius={8} dark={dark} style={{ marginBottom: 14 }} />
    </View>
  );
}

/** No looks yet (design/AppStates.dc.html): "Pose your first look" with the camera as the way in. */
export function FeedEmpty({ actionHref = '/Capture', onAction, style }: { actionHref?: Href; onAction?: () => void; style?: StyleProp<ViewStyle> }) {
  return <EmptyState glyph="◎" title="Pose your first look" body="Six angles, one outfit. The camera guides you through each one." actionLabel="Open camera" actionHref={actionHref} onAction={onAction} style={style} />;
}
