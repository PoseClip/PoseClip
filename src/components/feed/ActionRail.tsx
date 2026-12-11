import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, Icon } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** One action on the rail. Order in the array is the order drawn. */
export type FeedAction =
  | { kind: 'fire'; pressed: boolean; onPress: () => void; count?: string; /** Fill when lit. Design: #D4512A on Pose, oxblood on Photos/Angles. */ activeColor?: string }
  | { kind: 'comments'; href: Href; count?: string }
  | { kind: 'save'; onPress: () => void; saved?: boolean }
  | { kind: 'share'; onPress: () => void }
  | { kind: 'more'; href: Href; accessibilityLabel?: string };

export interface ActionRailProps {
  actions: FeedAction[];
  /** vertical = the right-hand rail on Pose (26/25/24 pt icons); horizontal = header actions (20 pt). */
  direction?: 'vertical' | 'horizontal';
  onDark?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Fire / comments / save / share / more as 44 pt labelled buttons with counts.
 * Toggles expose aria-pressed as accessibilityState.selected.
 */
export function ActionRail({ actions, direction = 'vertical', onDark, style }: ActionRailProps) {
  const router = useRouter();
  const vertical = direction === 'vertical';
  const ink = onDark ? color.paper : color.ink;
  const size = (big: number) => (vertical ? big : 20);
  const sw = vertical ? 1.4 : 1.5;
  const box: ViewStyle = { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' };
  const count = (c?: string) =>
    c && vertical ? (
      <Text size={11} weight={500} color={ink} style={{ marginTop: -8 }}>
        {c}
      </Text>
    ) : null;

  return (
    <View style={[vertical ? { flexDirection: 'column', alignItems: 'center', gap: 6 } : { flexDirection: 'row', alignItems: 'center' }, style]}>
      {actions.map((a) => {
        switch (a.kind) {
          case 'fire': {
            const hot = a.activeColor ?? color.oxblood;
            return (
              <React.Fragment key="fire">
                <Press accessibilityLabel="Fire this look" accessibilityState={{ selected: a.pressed }} haptic="light" onPress={a.onPress} style={box}>
                  <Icon name="fire" size={size(26)} color={a.pressed ? hot : ink} fill={a.pressed ? hot : 'none'} strokeWidth={1.5} />
                </Press>
                {count(a.count)}
              </React.Fragment>
            );
          }
          case 'comments':
            return (
              <React.Fragment key="comments">
                <Press accessibilityLabel="Comments" onPress={() => router.push(a.href)} style={box}>
                  <Icon name="comment" size={size(25)} color={ink} strokeWidth={sw} />
                </Press>
                {count(a.count)}
              </React.Fragment>
            );
          case 'save':
            return (
              <Press key="save" accessibilityLabel="Save to lookbook" accessibilityState={{ selected: !!a.saved }} onPress={a.onPress} style={box}>
                <Icon name="save" size={size(24)} color={ink} fill={a.saved ? ink : 'none'} strokeWidth={sw} />
              </Press>
            );
          case 'share':
            return (
              <Press key="share" accessibilityLabel="Share" onPress={a.onPress} style={box}>
                <Icon name="share" size={size(24)} color={ink} strokeWidth={sw} />
              </Press>
            );
          case 'more':
            return (
              <Press key="more" accessibilityLabel={a.accessibilityLabel ?? 'More options'} onPress={() => router.push(a.href)} style={[box, !vertical ? { marginRight: -12 } : null]}>
                <Icon name="more" size={size(24)} color={ink} />
              </Press>
            );
        }
      })}
    </View>
  );
}
