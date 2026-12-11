import React from 'react';
import { View } from 'react-native';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface UploadRowProps {
  name: string;
  /** 0–100. */
  progress: number;
  /** Tone of the 52 × 64 thumbnail block that stands in for the clip frame. */
  tone: string;
}

/** One angle's upload (design/Posting.dc.html): thumbnail, name, a 3 pt bar and Waiting / 42% / Ready. */
export function UploadRow({ name, progress, tone }: UploadRowProps) {
  const done = progress >= 100;
  const status = done ? 'Ready' : progress > 0 ? `${progress}%` : 'Waiting';
  return (
    <View style={{ minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View accessible={false} style={{ width: 52, height: 64, backgroundColor: tone }} />
      <View style={{ flex: 1, gap: 8 }}>
        <Text size={15}>{name}</Text>
        <View accessibilityRole="progressbar" accessibilityLabel={`${name} upload`} accessibilityValue={{ min: 0, max: 100, now: progress }} style={{ height: 3, backgroundColor: color.line }}>
          <View style={{ height: 3, width: `${progress}%`, backgroundColor: done ? color.ink : color.oxblood }} />
        </View>
      </View>
      <Label align="right" color={done ? color.ink : color.sub} style={{ width: 70 }}>
        {status}
      </Label>
    </View>
  );
}
