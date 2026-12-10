import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FigureStage } from '@/components/feed';

export interface IssueRowData {
  /** "02". */
  n: string;
  /** "Runway", "Model reel", "Designer spotlight", "How-to". */
  kind: string;
  title: string;
  meta: string;
  href: Href;
  /** Thumbnail colors. */
  jacket: string;
  trouser: string;
  skin: string;
  bg: string;
  floor: string;
}

/** One line of the "In this issue" contents: number, kind, title, meta and a 62 × 80 figure thumbnail. */
export function IssueRow({ item }: { item: IssueRowData }) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${item.n} ${item.kind}, ${item.title}, ${item.meta}`}
      pressScale={0.99}
      onPress={() => router.push(item.href)}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}
    >
      <Text size={20} weight={300} style={{ width: 30 }}>
        {item.n}
      </Text>
      <View style={{ flex: 1, gap: 2 }}>
        <Label letterSpacing={1.4} color={color.sub}>
          {item.kind}
        </Label>
        <Text size={16} weight={500} lineHeight={1.2}>
          {item.title}
        </Text>
        <Text size={12} color={color.sub}>
          {item.meta}
        </Text>
      </View>
      <FigureStage background={item.bg} floor={item.floor} jacket={item.jacket} shirt={item.jacket} trouser={item.trouser} skin={item.skin} style={{ width: 62, height: 80 }} />
    </Press>
  );
}
