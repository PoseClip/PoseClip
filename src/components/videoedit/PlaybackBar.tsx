import React from 'react';
import { View } from 'react-native';
import { Icon, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { fmt, round1 } from './model';

export interface PlaybackBarProps {
  playing: boolean;
  onToggle: () => void;
  /** Seconds: the playhead and the whole video. */
  head: number;
  total: number;
  onUndo: () => void;
  canUndo: boolean;
}

/** Play/pause, "0:02 / 0:13" and Undo, under the preview. */
export function PlaybackBar({ playing, onToggle, head, total, onUndo, canUndo }: PlaybackBarProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 8,
        paddingHorizontal: 14,
      }}
    >
      <Press
        accessibilityLabel={playing ? 'Pause' : 'Play'}
        onPress={onToggle}
        haptic="light"
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: color.ink,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={playing ? 'pause' : 'play'} size={16} color={color.paper} fill={color.paper} />
      </Press>
      <Text size={13} color={color.body} style={{ fontVariant: ['tabular-nums'] }} accessibilityLabel={`${fmt(round1(head))} of ${fmt(round1(total))}`}>
        {`${fmt(round1(head))} / ${fmt(round1(total))}`}
      </Text>
      <Press
        accessibilityState={{ disabled: !canUndo }}
        onPress={onUndo}
        style={{
          minHeight: 44,
          paddingHorizontal: 12,
          justifyContent: 'center',
        }}
      >
        <Label letterSpacing={2} color={canUndo ? color.ink : '#8A8A85'}>
          Undo
        </Label>
      </Press>
    </View>
  );
}
