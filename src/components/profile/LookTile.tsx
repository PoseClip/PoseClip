import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Press, Figure, AngleRing, ANGLES } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { LookTileData, TileAngle } from './palette';

export interface LookTileProps {
  look: LookTileData;
  width: number;
  height: number;
  /** For six-angle tiles: which of the six angles is showing right now. */
  angleIndex?: number;
  radius?: number;
}

/**
 * One look in a profile grid: toned block, 17% floor band, the placeholder
 * figure turned to its angle, and either a text badge or the six-angle pill
 * with the progress strips (design/Profile.dc.html grid cells).
 */
export function LookTile({ look, width, height, angleIndex = 0, radius = 0 }: LookTileProps) {
  const router = useRouter();
  const angle: TileAngle = look.multi ? ANGLES[angleIndex % 6] : (look.angle ?? 'Front');
  const t = look.tone;
  return (
    <Press
      accessibilityLabel={look.name ?? 'Look'}
      onPress={() => router.push(look.href ?? (look.multi ? '/Angles' : '/Main'))}
      style={{ width, height, backgroundColor: t.bg, overflow: 'hidden', borderRadius: radius }}
    >
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: t.floor }} />
      <View style={{ position: 'absolute', top: '9%', bottom: '5%', left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
        <Figure height={height * 0.86} angle={angle} jacket={t.j} shirt={t.tc} trouser={t.p} skin={t.skin} />
      </View>
      {look.badge && !look.multi ? (
        <Label letterSpacing={1} style={{ position: 'absolute', top: 7, left: 8 }}>
          {look.badge}
        </Label>
      ) : null}
      {look.multi ? (
        <>
          <View
            style={{
              position: 'absolute',
              top: 6,
              left: 6,
              height: 22,
              paddingLeft: 3,
              paddingRight: 7,
              borderRadius: 11,
              backgroundColor: 'rgba(255,255,255,.94)',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              shadowColor: '#000',
              shadowOpacity: 0.12,
              shadowRadius: 4,
              shadowOffset: { width: 0, height: 1 },
            }}
          >
            <AngleRing size={16} active={angleIndex % 6} strokeWidth={2.6} />
            <Label letterSpacing={0.9} weight={600}>
              6
            </Label>
            <Label letterSpacing={0.9}>{angle}</Label>
          </View>
          <View accessible={false} style={{ position: 'absolute', left: 5, right: 5, bottom: 5, flexDirection: 'row', gap: 2 }}>
            {ANGLES.map((_, i) => (
              <View key={i} style={{ flex: 1, height: 3, backgroundColor: i === angleIndex % 6 ? color.oxblood : i < angleIndex % 6 ? color.paper : 'rgba(255,255,255,.45)' }} />
            ))}
          </View>
        </>
      ) : null}
      {look.paid ? (
        <View style={{ position: 'absolute', left: 5, bottom: 5, height: 18, paddingHorizontal: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,.94)', justifyContent: 'center' }}>
          <Text size={11}>Earns commission</Text>
        </View>
      ) : null}
    </Press>
  );
}
