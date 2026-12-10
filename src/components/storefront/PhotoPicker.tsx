import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Icon, Press } from '@/ui';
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
 * each removable, and a dashed + tile that opens the phone's own photo picker.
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
          <View key={`${p.uri ?? p.tone}-${k}`} style={{ width: tileW, height: 112, backgroundColor: p.tone ?? color.stone, overflow: 'hidden' }}>
            {p.uri ? <Image source={{ uri: p.uri }} style={{ width: '100%', height: '100%' }} contentFit="cover" accessibilityIgnoresInvertColors /> : null}
            {k === 0 ? (
              <View style={{ position: 'absolute', left: 6, top: 6, backgroundColor: color.paper, paddingVertical: 3, paddingHorizontal: 6 }}>
                <Label letterSpacing={1}>Cover</Label>
              </View>
            ) : null}
            <Press
              accessibilityLabel={`Photo ${k + 1}${k === 0 ? ', cover' : ''}, tap to remove`}
              onPress={() => remove(k)}
              style={{ position: 'absolute', right: 4, top: 4, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.9)', alignItems: 'center', justifyContent: 'center' }}
            >
              <Icon name="close" size={12} strokeWidth={1.6} />
            </Press>
          </View>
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
