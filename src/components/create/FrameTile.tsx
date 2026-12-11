import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { AngleName } from '@/ui/AngleRing';
import { FigureStage } from '@/components/feed';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface FrameTileProps {
  /** 1-based frame number, drawn as "01". */
  n: number;
  angle: AngleName;
  isCover: boolean;
  onPress: () => void;
  height?: number;
}

/** Leather look from the design's contact sheet. */
const LEATHER = { jacket: '#5E3D2B', shirt: '#EFEDE6', trouser: '#3B2C24', shoe: '#161616', skin: '#5A3B2B' };

/**
 * One frame of the contact sheet (design/Clips.dc.html): the figure on the
 * stone backdrop, "01 · Front" label top-left, a 3 pt ink inset ring and the
 * "Cover" pill when it is the cover. Tapping makes it the cover.
 */
export function FrameTile({ n, angle, isCover, onPress, height = 186 }: FrameTileProps) {
  const label = `${String(n).padStart(2, '0')} · ${angle}`;
  return (
    <Press accessibilityLabel={`Frame ${String(n).padStart(2, '0')}, ${angle}`} accessibilityState={{ selected: isCover }} pressScale={0.98} onPress={onPress} style={{ flex: 1, height }}>
      <FigureStage angle={angle} {...LEATHER} crop={angle === 'Detail' ? { origin: '50% 9%', scale: 2.3 } : undefined} style={{ flex: 1 }}>
        <View pointerEvents="none" style={{ position: 'absolute', top: 7, left: 7, paddingVertical: 3, paddingHorizontal: 6, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.88)' }}>
          <Label letterSpacing={1.2}>{label}</Label>
        </View>
        {isCover ? (
          <>
            <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderWidth: 3, borderColor: color.ink }} />
            <View pointerEvents="none" style={{ position: 'absolute', bottom: 8, right: 6, height: 20, paddingHorizontal: 8, borderRadius: 10, backgroundColor: color.ink, justifyContent: 'center' }}>
              <Label letterSpacing={1.2} color={color.paper}>
                Cover
              </Label>
            </View>
          </>
        ) : null}
      </FigureStage>
    </Press>
  );
}
