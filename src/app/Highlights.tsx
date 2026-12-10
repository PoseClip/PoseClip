import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, TabBar, Press, Icon, AngleClipMark, Skeleton, ErrorState, EmptyState } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ShareSheet, FigureFill } from '@/components/feed';
import { useListLoad } from '@/components/profile';
import { FeedTypeNav, ReelRing, ReelRingData, IssueRow, IssueRowData } from '@/components/runway';

/**
 * Editorial · Highlights (design/Highlights.dc.html).
 * The weekly issue on paper: feed-type strip, POSECLIP masthead with the issue
 * line, the Model reels ring strip, the cover story with like/save/comments/share,
 * and the "In this issue" contents.
 *
 * Search params: `state=loading|empty|error` previews the list states.
 *
 * Routes reached through shared pieces on this screen (for scripts/check-routes.mjs):
 * FeedTypeNav → '/Main' '/Runway' · TabBar → '/Main' '/Runway' '/Capture' '/Profile'.
 */
const REELS: ReelRingData[] = [
  { name: 'ava.lune', jacket: '#1A1A1A', collar: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA', href: '/Runway', aria: 'Reel by ava.lune' },
  { name: 'kofi.m', jacket: '#5E3D2B', collar: '#EFEDE6', skin: '#5A3B2B', bg: '#CBCBC7', href: '/Runway', aria: 'Reel by kofi.m' },
  { name: 'noor.wears', jacket: '#E4DDCD', collar: '#F6F4EE', skin: '#5A3B2B', bg: '#CBCBC7', href: '/Runway', aria: 'Reel by noor.wears' },
  { name: 'Sponsored', jacket: '#2B2B29', collar: '#3A3A37', skin: '#8A5A3C', bg: '#E4DDCD', href: '/FeedAd', aria: 'Sponsored clip by Halden' },
  { name: 'maisonverre', jacket: '#6E1E24', collar: '#151515', skin: '#D9AE90', bg: '#D6D1C8', href: '/Runway', aria: 'Reel by maisonverre' },
  { name: 'lune.atelier', jacket: '#BFD8D2', collar: '#BFD8D2', skin: '#8A5A3C', bg: '#E2E2DE', href: '/Runway', aria: 'Reel by lune.atelier' },
];

const CONTENTS: IssueRowData[] = [
  { n: '02', kind: 'Runway', title: 'Maison Verre FW26, every look', meta: '32 clips · Paris', href: '/Runway', jacket: '#6E1E24', trouser: '#1E1E1E', skin: '#D9AE90', bg: '#1B1B19', floor: '#2A2926' },
  { n: '03', kind: 'Model reel', title: 'Ava Lune walks the city', meta: 'Reel · 0:42', href: '/Runway', jacket: '#1A1A1A', trouser: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA', floor: '#E1E1DD' },
  { n: '04', kind: 'Designer spotlight', title: 'Lune Atelier and the perfect loafer', meta: '4 min read', href: '/Designer', jacket: '#BFD8D2', trouser: '#2A2A2A', skin: '#8A5A3C', bg: '#CBCBC7', floor: '#2B2A28' },
  { n: '05', kind: 'How-to', title: 'Shoot your look from six angles', meta: 'Guide · 2 min', href: '/Capture', jacket: '#5E3D2B', trouser: '#3B2C24', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
];

export default function HighlightsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const { status, retry } = useListLoad(CONTENTS.length, state, 600);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const masthead = (
    <View style={{ paddingHorizontal: 16 }}>
      <FeedTypeNav active="editorial" />
      <View style={{ marginTop: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <View accessibilityRole="header" accessibilityLabel="POSECLIP" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AngleClipMark size={30} weight={9} arcWeight={6} />
          <Text size={26} weight={500} letterSpacing={5} lineHeight={1}>
            POSECLIP
          </Text>
        </View>
        <Label letterSpacing={1.5} lineHeight={1.5} align="right" color={color.sub}>
          Issue 47{'\n'}Week of Nov 23
        </Label>
      </View>
    </View>
  );

  return (
    <Screen>
      <ScreenScroll tabBar>
        <Rise style={{ paddingTop: insets.top }}>
          {masthead}

          {status === 'loading' ? (
            <HighlightsSkeleton />
          ) : status === 'error' ? (
            <ErrorState what="this issue" onRetry={retry} style={{ paddingVertical: 80 }} />
          ) : status === 'empty' ? (
            <EmptyState glyph="▭" title="This issue is still at the printer" body="New reels and stories land every week. Looks are always open." actionLabel="Browse looks" onAction={() => router.navigate('/Main')} style={{ paddingVertical: 80 }} />
          ) : (
            <>
              <View accessibilityLabel="Model reels" style={{ paddingTop: 14 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 10 }}>
                  <Label letterSpacing={1.5}>Model reels</Label>
                  <Label letterSpacing={1.5} color={color.sub}>
                    New today
                  </Label>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingHorizontal: 16 }}>
                  {REELS.map((r) => (
                    <ReelRing key={r.name} reel={r} />
                  ))}
                </ScrollView>
              </View>

              <Hero style={{ marginTop: 18 }}>
                <Press accessibilityRole="link" accessibilityLabel="Cover story: The soft shoulder returns" pressScale={0.99} onPress={() => router.push('/Main')} style={{ height: 440, backgroundColor: '#EDEDEA', overflow: 'hidden' }}>
                  <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '22%', backgroundColor: '#E1E1DD' }} />
                  <View pointerEvents="none" style={{ position: 'absolute', top: 70, bottom: 30, left: 120, right: 0 }}>
                    <FigureFill angle="Walk" jacket="#1A1A1A" trouser="#1A1A1A" shirt="#D9AE90" skin="#D9AE90" shoe="#111111" />
                  </View>
                  <View style={{ position: 'absolute', left: 16, top: 22, width: 170, gap: 8 }}>
                    <Label letterSpacing={1.8}>Cover story</Label>
                    <Text size={38} weight={300} lineHeight={1}>
                      The soft shoulder returns
                    </Text>
                    <Text size={12} lineHeight={1.45} color={color.body}>
                      Twelve looks, shot from every angle, on why tailoring stopped trying so hard.
                    </Text>
                    <Label letterSpacing={1.5} color={color.body}>
                      12 looks · 6 min read
                    </Label>
                  </View>
                </Press>
              </Hero>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 4, paddingTop: 4, borderBottomWidth: 1, borderBottomColor: '#E1E1DD' }}>
                <Action label={liked ? '2,415' : '2,414'} accessibilityLabel={liked ? 'Unlike the cover story' : 'Like the cover story'} selected={liked} onPress={() => setLiked((v) => !v)}>
                  <Icon name="heart" size={18} color={color.ink} fill={liked ? color.oxblood : 'none'} strokeWidth={1.4} />
                </Action>
                <Action label={saved ? 'Saved' : 'Save'} accessibilityLabel={saved ? 'Remove from saved' : 'Save the cover story'} selected={saved} onPress={() => setSaved((v) => !v)}>
                  <Icon name="save" size={18} color={color.ink} fill={saved ? color.ink : 'none'} strokeWidth={1.4} />
                </Action>
                <Action label="86" accessibilityLabel="Comments, 86" role="link" onPress={() => router.push('/Comments')}>
                  <Icon name="comment" size={18} color={color.ink} strokeWidth={1.4} />
                </Action>
                <View style={{ flex: 1 }} />
                <Action label="Share" accessibilityLabel="Share the cover story" onPress={() => setShareOpen(true)}>
                  <Svg width={20} height={20} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
                    <Path d="M12 15V4M8 8l4-4 4 4M5 12v7h14v-7" fill="none" stroke={color.ink} strokeWidth={1.4} />
                  </Svg>
                </Action>
              </View>

              <View accessibilityLabel="In this issue" style={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 24 }}>
                <Label letterSpacing={1.5} style={{ paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: color.ink }}>
                  In this issue
                </Label>
                {CONTENTS.map((c) => (
                  <IssueRow key={c.n} item={c} />
                ))}
              </View>
            </>
          )}
        </Rise>
      </ScreenScroll>
      <TabBar active="editorial" />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share the cover story" url="https://poseclip.com/issue/47/the-soft-shoulder-returns" message="The soft shoulder returns · POSECLIP Issue 47" messageHref="/NewMessage" />
    </Screen>
  );
}

/** One 44 pt action in the cover-story row: icon, then an 11 pt tracked label or count. */
function Action({ label, accessibilityLabel, selected, role = 'button', onPress, children }: { label: string; accessibilityLabel: string; selected?: boolean; role?: 'button' | 'link'; onPress: () => void; children: React.ReactNode }) {
  return (
    <Press accessibilityRole={role} accessibilityLabel={accessibilityLabel} accessibilityState={selected === undefined ? undefined : { selected }} onPress={onPress} style={{ height: 44, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      {children}
      <Label letterSpacing={1.4}>{label}</Label>
    </Press>
  );
}

/** Gray shapes where the reels, cover and contents will be. */
function HighlightsSkeleton() {
  return (
    <View accessibilityLabel="Loading this issue" accessibilityLiveRegion="polite" style={{ paddingTop: 14, gap: 14 }}>
      <View style={{ flexDirection: 'row', gap: 14, paddingHorizontal: 16 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} width={62} height={62} radius={31} />
        ))}
      </View>
      <Skeleton height={440} radius={0} />
      <View style={{ paddingHorizontal: 16, gap: 12 }}>
        <Skeleton width="60%" height={14} radius={7} />
        <Skeleton width="80%" height={14} radius={7} />
        <Skeleton width="50%" height={14} radius={7} />
      </View>
    </View>
  );
}

