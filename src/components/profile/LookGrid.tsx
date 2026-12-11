import React, { useEffect, useState } from 'react';
import { StyleProp, useWindowDimensions, View, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { Press, Figure, Skeleton } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { LookTile } from './LookTile';
import type { LookTileData, LookbookData } from './palette';

export interface LookGridProps {
  looks: LookTileData[];
  /** Row height; the design uses 168 for the grid and 160 for the ring. */
  tileHeight?: number;
  columns?: number;
  gap?: number;
  /** Horizontal padding around the grid (3 in the design). */
  padding?: number;
  paddingBottom?: number;
  /** Six-angle tiles turn to the next angle every 1.1 s, as in the design. */
  cycle?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The 3-column look grid (3 pt gaps). Six-angle tiles each start on a
 * different angle (tick + index) and turn together every 1.1 s.
 */
export function LookGrid({ looks, tileHeight = 168, columns = 3, gap = 3, padding = 3, paddingBottom = 24, cycle = true, style }: LookGridProps) {
  const { width } = useWindowDimensions();
  const tile = (width - padding * 2 - gap * (columns - 1)) / columns;
  const hasMulti = looks.some((l) => l.multi);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!cycle || !hasMulti) return;
    const t = setInterval(() => setTick((v) => (v + 1) % 6), 1100);
    return () => clearInterval(t);
  }, [cycle, hasMulti]);
  return (
    <View accessibilityRole="list" style={[{ flexDirection: 'row', flexWrap: 'wrap', gap, paddingHorizontal: padding, paddingBottom }, style]}>
      {looks.map((l, i) => (
        <LookTile key={l.key} look={l} width={tile} height={tileHeight} angleIndex={(tick + i) % 6} />
      ))}
    </View>
  );
}

/** Gray tiles while a grid loads. */
export function LookGridSkeleton({ count = 6, tileHeight = 168, columns = 3, gap = 3, padding = 3 }: { count?: number; tileHeight?: number; columns?: number; gap?: number; padding?: number }) {
  const { width } = useWindowDimensions();
  const tile = (width - padding * 2 - gap * (columns - 1)) / columns;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap, paddingHorizontal: padding, paddingBottom: 24 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} width={tile} height={tileHeight} radius={0} />
      ))}
    </View>
  );
}

/** Two-up lookbook covers (210 pt, radius 12) with title and tracked meta line. */
export function LookbookGrid({ books, style }: { books: LookbookData[]; style?: StyleProp<ViewStyle> }) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const w = (width - 32 - 10) / 2;
  return (
    <View accessibilityRole="list" style={[{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, rowGap: 14, paddingHorizontal: 16, paddingBottom: 24 }, style]}>
      {books.map((b) => (
        <Press key={b.key} accessibilityLabel={`${b.title}, ${b.meta}`} onPress={() => router.push(b.href ?? '/Main')} style={{ width: w, gap: 6 }}>
          <View style={{ height: 210, borderRadius: 12, backgroundColor: b.tone.bg, overflow: 'hidden' }}>
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: b.tone.floor }} />
            <View style={{ position: 'absolute', top: '9%', bottom: '5%', left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
              <Figure height={210 * 0.86} jacket={b.tone.j} shirt={b.tone.tc} trouser={b.tone.p} skin={b.tone.skin} />
            </View>
          </View>
          <Text size={15} weight={500}>
            {b.title}
          </Text>
          <Label letterSpacing={1.2} color={color.sub}>
            {b.meta}
          </Label>
        </Press>
      ))}
    </View>
  );
}
