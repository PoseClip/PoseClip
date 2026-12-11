import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Figure, Icon, Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { starText } from './Rating';
import type { Review, VideoReview } from './types';

export interface ReviewCardProps {
  review: Review;
  /** Whether the reader has marked it helpful (adds one to the count). */
  helpful?: boolean;
  onHelpful?: (review: Review) => void;
  /** Where "Watch review" goes. */
  videoHref?: Href;
  last?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * One written review: stars and date, title, body, self-reported fit and size
 * pills, an optional "Watch review" link, the reviewer's badge and a Helpful toggle.
 */
export function ReviewCard({ review: r, helpful = false, onHelpful, videoHref = '/ReviewVideo', last, style }: ReviewCardProps) {
  const router = useRouter();
  return (
    <View accessibilityRole="summary" style={[{ paddingVertical: 16, borderBottomWidth: last ? 0 : 1, borderBottomColor: color.line, gap: 6 }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text size={13} letterSpacing={1} accessibilityLabel={`${r.stars} out of 5 stars`}>
          {starText(r.stars)}
        </Text>
        <Text size={11} color={color.sub}>
          {r.when}
        </Text>
      </View>
      <Text size={15} weight={500}>
        {r.title}
      </Text>
      <Text size={14} lineHeight={1.5} color={color.body}>
        {r.body}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
        <Pill>{r.fit}</Pill>
        <Pill>{`Wears ${r.size}`}</Pill>
        {r.video ? (
          <Press accessibilityRole="link" accessibilityLabel={`Watch review by ${r.by}`} onPress={() => router.push(videoHref)} style={{ height: 32, paddingHorizontal: 12, borderRadius: 16, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name="play" size={10} color={color.paper} />
            <Text size={11} color={color.paper}>
              Watch review
            </Text>
          </Press>
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <Text size={12} color={color.sub} style={{ flex: 1 }}>
          @{r.by} · {r.badge}
        </Text>
        <Press
          accessibilityLabel={`Helpful, ${r.helpful + (helpful ? 1 : 0)}`}
          accessibilityState={{ selected: helpful }}
          onPress={() => onHelpful?.(r)}
          style={{ height: 36, paddingHorizontal: 10, borderWidth: 1, borderColor: helpful ? color.ink : color.lineStrong, borderRadius: 18, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text size={11}>Helpful · {r.helpful + (helpful ? 1 : 0)}</Text>
        </Press>
      </View>
    </View>
  );
}

function Pill({ children }: { children: string }) {
  return (
    <View style={{ height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
      <Text size={11}>{children}</Text>
    </View>
  );
}

export interface VideoReviewTileProps {
  video: VideoReview;
  href?: Href;
  width?: number;
  height?: number;
}

/** A 124 × 210 video review card: stars and length on top, play button, @reviewer and self-reported fit below. */
export function VideoReviewTile({ video: v, href = '/ReviewVideo', width = 124, height = 210 }: VideoReviewTileProps) {
  const router = useRouter();
  return (
    <Press accessibilityRole="link" accessibilityLabel={`Video review by ${v.by}, ${v.dur}`} pressScale={0.98} onPress={() => router.push(href)} style={{ width, height, borderRadius: 12, backgroundColor: v.bg, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '18%', backgroundColor: color.darkStage }} />
      <View style={{ position: 'absolute', top: '14%', bottom: '8%', left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
        <Figure height={height * 0.78} jacket={v.jacket} trouser={v.trouser} skin={v.skin} shirt={v.jacket} />
      </View>
      <View style={{ position: 'absolute', top: 8, left: 8, right: 8, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text size={11}>★ {v.stars}</Text>
        <Text size={11}>{v.dur}</Text>
      </View>
      <View style={{ position: 'absolute', left: '50%', top: '40%', width: 40, height: 40, marginLeft: -20, marginTop: -20, borderRadius: 20, backgroundColor: 'rgba(17,17,17,.6)', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="play" size={14} color={color.paper} />
      </View>
      <View style={{ position: 'absolute', left: 8, right: 8, bottom: 6 }}>
        <Text size={11} color={color.paper}>
          @{v.by}
        </Text>
        <Text size={11} color="#D6D6D1">
          {v.fit}
        </Text>
      </View>
    </Press>
  );
}
