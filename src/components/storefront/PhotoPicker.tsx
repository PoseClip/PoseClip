import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface PickedPhoto {
  /** Local URI from the phone's photo picker, or a toned placeholder colour for sample photos. */
  uri?: string;
  tone?: string;
}

export interface PhotoPickerProps {
  photos: PickedPhoto[];
  onChange: (photos: PickedPhoto[]) => void;
  /** Most photos allowed (design: 6). */
  max?: number;
}

/**
 * "Photos · up to 6": a 3-column grid of 112 pt tiles, the first marked Cover,
 * each removed with a long press (the design draws no remove control), and a dashed + tile that opens the phone's own photo picker.
 */
export function PhotoPicker({ photos, onChange, max = 6 }: PhotoPickerProps) {
  const { width } = useWindowDimensions();
  const tileW = (width - 32 - 12) / 3;
  const add = async () => {
    const left = max - photos.length;
    if (left <= 0) return;
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.9, allowsMultipleSelection: true, selectionLimit: left }).catch(() => null);
    if (!res || res.canceled) return;
    onChange([...photos, ...res.assets.map((a) => ({ uri: a.uri }))].slice(0, max));
  };
  const remove = (k: number) => onChange(photos.filter((_, j) => j !== k));

  return (
    <View style={{ gap: 8 }}>
      <Label letterSpacing={1.4} color={color.sub}>
        Photos · up to {max}
      </Label>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {photos.map((p, k) => (
          <Press
            key={`${p.uri ?? p.tone}-${k}`}
            accessibilityLabel={`Photo ${k + 1}${k === 0 ? ', cover' : ''}`}
            accessibilityHint="Touch and hold to remove"
            accessibilityActions={[{ name: 'remove', label: 'Remove photo' }]}
            onAccessibilityAction={(e) => {
              if (e.nativeEvent.actionName === 'remove') remove(k);
            }}
            onLongPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => undefined);
              remove(k);
            }}
            pressScale={0.97}
            style={{ width: tileW, height: 112, backgroundColor: p.tone ?? color.stone, overflow: 'hidden' }}
          >
            {p.uri ? <Image source={{ uri: p.uri }} style={{ width: '100%', height: '100%' }} contentFit="cover" accessibilityIgnoresInvertColors /> : null}
            {k === 0 ? (
              <View style={{ position: 'absolute', left: 6, top: 6, backgroundColor: color.paper, paddingVertical: 3, paddingHorizontal: 6 }}>
                <Label letterSpacing={1}>Cover</Label>
              </View>
            ) : null}
          </Press>
        ))}
        {photos.length < max ? (
          <Press accessibilityLabel="Add photo" onPress={add} style={{ width: tileW, height: 112, borderWidth: 1, borderStyle: 'dashed', borderColor: color.muted, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={28} weight={300}>
              +
            </Text>
          </Press>
        ) : null}
      </View>
    </View>
  );
}
