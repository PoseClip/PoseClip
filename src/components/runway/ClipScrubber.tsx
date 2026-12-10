import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ClipScrubberProps {
  playing: boolean;
  onTogglePlay: () => void;
  /** 0–1. */
  progress: number;
  /** "0:08 / 0:48". */
  time: string;
  /** Accessibility labels; design: "Pause runway clip" / "Play runway clip". */
  pauseLabel?: string;
  playLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Play/pause, the 2 pt progress line and the elapsed time of a runway clip. */
export function ClipScrubber({ playing, onTogglePlay, progress, time, pauseLabel = 'Pause runway clip', playLabel = 'Play runway clip', style }: ClipScrubberProps) {
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>
      <Press accessibilityLabel={playing ? pauseLabel : playLabel} onPress={onTogglePlay} style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={16} height={16} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
          <Path d={playing ? 'M5 4h5v16H5z M14 4h5v16h-5z' : 'M6 4l14 8-14 8z'} fill={color.paper} />
        </Svg>
      </Press>
      <View accessible accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: pct }} style={{ flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,.25)' }}>
        <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, backgroundColor: color.paper }} />
      </View>
      <Text size={11} color="#C9C9C3">
        {time}
      </Text>
    </View>
  );
}

/** The 44 pt speaker button: waves when sound is on, a cross when muted. Labels "Mute" / "Unmute". */
export function SoundButton({ on, onToggle, style }: { on: boolean; onToggle: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <Press accessibilityLabel={on ? 'Mute' : 'Unmute'} onPress={onToggle} style={[{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
        <Path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke={color.paper} strokeWidth={1.5} />
        <Path d={on ? 'M16 9a4 4 0 010 6 M18.5 6.5a8 8 0 010 11' : 'M16 9l5 6 M21 9l-5 6'} fill="none" stroke={color.paper} strokeWidth={1.5} />
      </Svg>
    </Press>
  );
}
