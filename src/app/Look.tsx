import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, TabBar, Press, Button, Icon, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FeedMasthead, ActionRail, FigureStage, ShareSheet, FeedSkeleton, FeedEmpty, useFeedLayout, useFeedLooks, FeedCrop } from '@/components/feed';

/**
 * Feed 2 · Photos (design/Look.dc.html).
 * "Up close": three close-up crops of the look that open the piece, the piece
 * list with prices, Complete the look, the stylist's quote and Next: 6 angles.
 *
 * Routes reached through shared pieces on this screen (for scripts/check-routes.mjs):
 * TabBar → '/Capture' '/Runway' '/Highlights' '/Profile'.
 */
export default function LookScreen() {
  const router = useRouter();
  const { width, fromBottom } = useFeedLayout();
  const feed = useFeedLooks();
  const look = feed.looks[0];
  const [fire, setFire] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const header = (
    <FeedMasthead
      variant="compact"
      active="photos"
      onPaper
      backHref="/Main"
      backLabel="Back to pose"
      right={
        <ActionRail
          direction="horizontal"
          actions={[
            { kind: 'share', onPress: () => setShareOpen(true) },
            { kind: 'fire', pressed: fire, onPress: () => setFire((v) => !v) },
            { kind: 'comments', href: '/Comments' },
            { kind: 'more', href: '/LookOptions', accessibilityLabel: 'More options' },
          ]}
        />
      }
      style={{ zIndex: 2 }}
    />
  );

  if (feed.loading || feed.error || !look) {
    return (
      <Screen>
        {header}
        {feed.loading ? (
          <FeedSkeleton style={{ paddingTop: 12, paddingBottom: fromBottom(84) + 12 }} />
        ) : feed.error ? (
          <ErrorState what="the look" onRetry={feed.retry} style={{ paddingBottom: fromBottom(84) }} />
        ) : (
          <FeedEmpty actionHref="/Capture" style={{ paddingBottom: fromBottom(84) }} />
        )}
        <TabBar active="feed" />
      </Screen>
    );
  }

  const half = (width - 3) / 2;
  /** Every photo and price opens the piece. */
  const openPiece = (c: FeedCrop) => router.push(c.href ?? '/Product');
  const figure = { jacket: look.jacket, shirt: look.shirt, trouser: look.trouser, skin: look.skin };

  return (
    <Screen>
      {header}
      <ScreenScroll tabBar>
        <Rise>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 6, paddingHorizontal: 16, paddingBottom: 12 }}>
            <Text size={30} weight={300} accessibilityRole="header">
              Up close
            </Text>
            <Label letterSpacing={1.5} color={color.sub}>
              Tap a photo to shop
            </Label>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 3 }}>
            {look.crops.map((c) => (
              <Press key={c.n} accessibilityRole="link" accessibilityLabel={`${c.detail}: ${c.brand} ${c.item}, ${c.price}`} pressScale={0.99} onPress={() => openPiece(c)} style={{ width: c.span === 2 ? width : half, height: c.height }}>
                <FigureStage angle={look.angle} crop={{ origin: c.origin, scale: c.scale }} style={{ flex: 1 }} {...figure}>
                  <Text size={26} weight={300} lineHeight={1} style={{ position: 'absolute', left: 12, top: 12 }}>
                    {c.n}
                  </Text>
                </FigureStage>
              </Press>
            ))}
          </View>

          <View accessibilityRole="list" style={{ paddingTop: 4, paddingHorizontal: 16 }}>
            {look.crops.map((c) => (
              <View key={c.n} style={{ flexDirection: 'row', alignItems: 'baseline', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Text size={18} weight={300} style={{ width: 34 }}>
                  {c.n}
                </Text>
                <View style={{ flex: 1 }}>
                  <Label color={color.sub}>{c.detail}</Label>
                  <Text size={14} weight={500}>
                    {c.brand} — {c.item}
                  </Text>
                </View>
                <Press accessibilityRole="link" accessibilityLabel={`${c.price}, view piece`} pressScale={1} onPress={() => openPiece(c)} style={{ height: 32, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: color.ink }}>
                  <Text size={13} weight={500}>
                    {c.price}
                  </Text>
                </Press>
              </View>
            ))}
          </View>

          <Button title="Complete the look · all in your size" variant="outline" href="/CompleteLook" style={{ marginTop: 12, marginHorizontal: 16, height: 48, borderRadius: 24 }} />

          <View style={{ marginTop: 22, marginHorizontal: 16, marginBottom: 8, alignItems: 'center' }}>
            <Text size={24} weight={300} lineHeight={1.25} align="center">
              {look.quote}
            </Text>
            <Label letterSpacing={1.5} color={color.sub} style={{ marginTop: 8 }}>
              {look.creator.handle}, {look.creator.role}
            </Label>
          </View>

          <Button title="Next: 6 angles" href="/Angles" right={<Icon name="arrowDown" size={16} color={color.paper} strokeWidth={1.6} />} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 24, height: 48, borderRadius: 24, gap: 8 }} />
        </Rise>
      </ScreenScroll>

      <TabBar active="feed" />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share look" messageHref="/NewMessage" />
    </Screen>
  );
}
