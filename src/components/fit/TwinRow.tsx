import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press, Skeleton } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FitStage, FitTone } from './FitStage';
import { AngleProofBadge } from './AngleProofBadge';

export interface Twin {
  name: string;
  mono: string;
  /** Avatar colour. */
  bg: string;
  /** "96%" */
  match: string;
}

export interface TwinAvatarProps {
  twin: Twin;
  selected: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

/** A twin in the strip: 56 pt monogram circle (3.5 pt ink ring when picked), @name and oxblood match. */
export function TwinAvatar({ twin, selected, onPress, style }: TwinAvatarProps) {
  return (
    <Press
      accessibilityLabel={`${twin.name}, ${twin.match} match`}
      accessibilityState={{ selected }}
      haptic="selection"
      onPress={onPress}
      style={[{ width: 64, alignItems: 'center', gap: 4 }, style]}
    >
      {/* 2 pt white gap then a 1.5 pt ink ring when picked (the design's two box-shadows). */}
      <View style={{ width: 63, height: 63, borderRadius: 31.5, margin: -3.5, borderWidth: 1.5, borderColor: selected ? color.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: twin.bg, alignItems: 'center', justifyContent: 'center' }}>
          <Text size={15} color={color.paper} accessible={false}>
            {twin.mono}
          </Text>
        </View>
      </View>
      <Text size={11} numberOfLines={1} accessible={false} style={{ marginTop: 4 }}>
        {twin.name}
      </Text>
      <Text size={11} color={color.oxblood} accessible={false}>
        {twin.match}
      </Text>
    </Press>
  );
}

export interface TwinLook {
  by: string;
  /** "5’6″ · S" */
  body: string;
  name: string;
  /** Size worn. */
  size: string;
  /** The twin's one-line note, shown in quotes. */
  note: string;
  /** "9 of 10 fit twins kept it" */
  kept: string;
  tone: FitTone;
}

export interface TwinLookRowProps {
  look: TwinLook;
  href?: Href;
  style?: StyleProp<ViewStyle>;
}

/** A piece a twin kept: 120 × 170 stage, "@by · body", name, "Wears S · “note”", kept line, Angle Proof. Opens the product. */
export function TwinLookRow({ look: l, href = '/Product', style }: TwinLookRowProps) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${l.name}. ${l.by}, ${l.body}, wears ${l.size}. ${l.note}. ${l.kept}`}
      pressScale={0.98}
      onPress={() => router.push(href)}
      style={[{ flexDirection: 'row', gap: 12 }, style]}
    >
      <FitStage tone={l.tone} height={170} radius={10} padTop={10} style={{ width: 120 }} />
      <View style={{ flex: 1, minWidth: 0, gap: 4, paddingTop: 4 }}>
        <Label color={color.sub}>
          @{l.by} · {l.body}
        </Label>
        <Text size={16} weight={500}>
          {l.name}
        </Text>
        <Text size={13} color={color.sub}>
          Wears {l.size} · “{l.note}”
        </Text>
        <Text size={12} color="#2E6B3A">
          {l.kept}
        </Text>
        <AngleProofBadge style={{ marginTop: 4 }} />
      </View>
    </Press>
  );
}

/** Gray shapes where the twin rows will be. */
export function TwinLookRowSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View style={{ gap: 18 }}>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
          <Skeleton width={120} height={170} radius={10} />
          <View style={{ flex: 1, gap: 8, paddingTop: 4 }}>
            <Skeleton width="60%" height={11} />
            <Skeleton width="80%" height={16} />
            <Skeleton width="90%" height={13} />
            <Skeleton width="50%" height={12} />
          </View>
        </View>
      ))}
    </View>
  );
}
