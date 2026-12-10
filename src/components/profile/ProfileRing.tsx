import React from 'react';
import { StyleProp, useWindowDimensions, View, ViewStyle } from 'react-native';
import { Figure, Icon } from '@/ui';
import { color } from '@/theme/tokens';
import { LookTile } from './LookTile';
import type { LookTileData } from './palette';

export interface PortraitProps {
  size?: number;
  bg?: string;
  jacket?: string;
  shirt?: string;
  skin?: string;
  border?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Round profile photo: the placeholder figure's head and shoulders, scaled
 * 3.1× inside a circle with a 6 pt white ring (the design's avatar over the ring).
 */
export function Portrait({ size = 200, bg = color.sand, jacket = color.sand, shirt = color.figureCloth, skin = color.figureSkin, border = 6, style }: PortraitProps) {
  // The design scales the 480-unit figure 3.1× about a point 7% down, after moving it 30% down.
  const figH = size * 3.1;
  const figW = (figH * 200) / 480;
  const top = size * 0.37 - 0.07 * figH;
  return (
    <View accessible={false} style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, borderWidth: border, borderColor: color.paper, overflow: 'hidden' }, style]}>
      <View style={{ position: 'absolute', top: top - border, left: (size - figW) / 2 - border }}>
        <Figure height={figH} jacket={jacket} shirt={shirt} skin={skin} />
      </View>
    </View>
  );
}

export interface ProfileRingProps {
  /** Nine cells, row by row; null = the white centre cell. */
  tiles: (LookTileData | null)[];
  portrait?: PortraitProps;
  /** Show the oxblood check at the avatar's lower right, with this label. */
  verified?: string;
  /** Private account seen by a non-follower: tiles are blank and not tappable. */
  isPrivate?: boolean;
  rowHeight?: number;
}

/**
 * The 3 × 3 ring of looks behind the 200 pt round profile photo
 * (design/Profile.dc.html and PersonProfile.dc.html).
 */
export function ProfileRing({ tiles, portrait, verified, isPrivate, rowHeight = 160 }: ProfileRingProps) {
  const { width } = useWindowDimensions();
  const cell = (width - 6) / 3;
  return (
    <View style={{ marginTop: 8 }}>
      <View accessibilityRole="list" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 3 }}>
        {tiles.map((t, i) =>
          t === null ? (
            <View key={`c${i}`} accessible={false} style={{ width: cell, height: rowHeight, backgroundColor: color.paper }} />
          ) : isPrivate ? (
            <View key={t.key} accessibilityLabel="Private look" style={{ width: cell, height: rowHeight, backgroundColor: '#ECEBE7' }} />
          ) : (
            <LookTile key={t.key} look={t} width={cell} height={rowHeight} />
          ),
        )}
      </View>
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 200, height: 200 }}>
          <Portrait {...portrait} />
          {verified ? (
            <View
              accessibilityLabel={verified}
              style={{ position: 'absolute', left: 100 + 56, top: 100 + 58, width: 30, height: 30, borderRadius: 15, backgroundColor: color.oxblood, borderWidth: 3, borderColor: color.paper, alignItems: 'center', justifyContent: 'center' }}
            >
              <Icon name="check" size={12} color={color.paper} strokeWidth={3} />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
