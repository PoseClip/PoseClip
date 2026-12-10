import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, TabBar, Press, Icon, Wordmark, Button, ButtonRow, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useSession } from '@/state/session';
import { ProfileRing, StatsBar, SectionTabs, LookGrid, LookGridSkeleton, LookbookGrid, ShareSheet, useListLoad, look, PAL, type LookTileData, type LookbookData } from '@/components/profile';

/**
 * Profile · My lookbook (design/Profile.dc.html). Tab bar, "Me" active.
 * Ring of looks around the profile photo, stats, Edit profile / Share lookbook,
 * then Looks · Lookbooks · Tagged · Saved.
 *
 * Tab bar (via <TabBar active="me" />): '/Main', '/Runway', '/Capture', '/Highlights', '/Profile'.
 * Look tiles (via LookGrid/ProfileRing): six-angle looks open '/Angles', others '/Main'.
 * Share lookbook (via ShareSheet): '/NewMessage'.
 *
 * Route params (for previewing states, not in the design):
 *   state = loading | empty | error   forces the grid's list state, e.g. /Profile?state=empty
 */
const TABS = ['Looks', 'Lookbooks', 'Tagged', 'Saved'] as const;
type Tab = (typeof TABS)[number];

const GRIDS: Record<Exclude<Tab, 'Lookbooks'>, LookTileData[]> = {
  Looks: [
    look('l1', 'cream', { multi: true, href: '/Angles', name: 'Look 01, Cream Tailoring, six angles' }),
    look('l2', 'leather'),
    look('l3', 'oxblood', { angle: 'Detail' }),
    look('l4', 'stone', { badge: 'Clip' }),
    look('l5', 'black', { multi: true, href: '/Angles', name: 'Black column, six angles' }),
    look('l6', 'mint', { angle: 'Detail' }),
    look('l7', 'cream', { angle: 'Back' }),
    look('l8', 'leather', { angle: 'Detail' }),
    look('l9', 'stone', { multi: true, href: '/Angles', name: 'Stone workwear, six angles' }),
  ],
  Tagged: [look('t1', 'black', { badge: '@ava.lune' }), look('t2', 'oxblood', { badge: '@maisonverre' }), look('t3', 'mint'), look('t4', 'cream', { angle: 'Detail' }), look('t5', 'leather', { badge: '@kofi.m' }), look('t6', 'stone')],
  Saved: [look('s1', 'oxblood', { badge: 'Runway' }), look('s2', 'black'), look('s3', 'cream'), look('s4', 'mint', { angle: 'Detail' }), look('s5', 'leather'), look('s6', 'stone', { angle: 'Detail' })],
};
const BOOKS: LookbookData[] = [
  { key: 'b1', tone: PAL.cream, title: 'Winter tailoring', meta: '14 looks · Public' },
  { key: 'b2', tone: PAL.leather, title: 'Brown on brown', meta: '9 looks · Public' },
  { key: 'b3', tone: PAL.black, title: 'Evening, simply', meta: '6 looks · Private' },
  { key: 'b4', tone: PAL.mint, title: 'Spring wish list', meta: '21 pieces · Private' },
];
const RING: (LookTileData | null)[] = [
  look('r1', 'leather', { name: 'Brown on brown' }),
  look('r2', 'cream', { name: 'Cream Tailoring' }),
  look('r3', 'oxblood', { angle: '3/4', name: 'Oxblood runway' }),
  look('r4', 'mint', { angle: 'Detail', name: 'Spring mint' }),
  null,
  look('r5', 'black', { name: 'Black column' }),
  look('r6', 'stone', { angle: 'Back', name: 'Stone workwear' }),
  look('r7', 'cream', { angle: 'Detail', name: 'Cream detail' }),
  look('r8', 'leather', { angle: '3/4', name: 'Leather 3/4' }),
];

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const displayName = useSession((s) => s.displayName);
  const username = useSession((s) => s.username);
  const role = useSession((s) => s.role);
  const [tab, setTab] = useState<Tab>('Looks');
  const [shareOpen, setShareOpen] = useState(false);
  const items = tab === 'Lookbooks' ? BOOKS : GRIDS[tab];
  const { status, retry } = useListLoad(state === 'empty' ? 0 : items.length, state);

  return (
    <Screen>
      <ScreenScroll tabBar>
        <Rise>
          <View style={{ paddingTop: insets.top, paddingLeft: 16, paddingRight: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: insets.top + 44 }}>
            <Wordmark />
            <View style={{ flexDirection: 'row' }}>
              <Press accessibilityLabel="Activity, 3 new" onPress={() => router.push('/Notifications')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="bell" size={20} strokeWidth={1.4} />
                <View style={{ position: 'absolute', top: 10, right: 10, width: 7, height: 7, borderRadius: 3.5, backgroundColor: color.oxblood }} />
              </Press>
              <Press accessibilityLabel="Inbox, 3 unread" onPress={() => router.push('/Inbox')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="share" size={20} strokeWidth={1.4} />
              </Press>
              <Press accessibilityLabel="Settings, help and safety" onPress={() => router.push('/Settings')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Svg width={20} height={20} viewBox="0 0 24 24" accessible={false}>
                  <Path d="M4 7h16M4 12h16M4 17h16" stroke={color.ink} strokeWidth={1.4} strokeLinecap="round" />
                </Svg>
              </Press>
            </View>
          </View>

          <ProfileRing tiles={RING} verified="Verified stylist" portrait={{ bg: color.sand, jacket: color.sand, shirt: color.figureCloth, skin: color.figureSkin }} />

          <View style={{ alignItems: 'center', gap: 4, paddingTop: 14, paddingHorizontal: 16 }}>
            <Text size={24} accessibilityRole="header">
              {displayName}
            </Text>
            <Text size={13} color={color.sub}>
              @{username} · {role} · Brooklyn
            </Text>
            <Text size={13} lineHeight={1.45} color={color.body} align="center" style={{ marginTop: 6, maxWidth: 300 }}>
              Tailoring, quietly. Every look shot from six angles.
            </Text>
            <StatsBar
              style={{ marginTop: 14, alignSelf: 'stretch' }}
              stats={[
                { value: '48', label: 'Looks' },
                { value: '12.4k', label: 'Followers', href: '/Followers' },
                { value: '$38k', label: 'Shopped', href: '/CreatorEarnings' },
              ]}
            />
            <ButtonRow style={{ marginTop: 12, alignSelf: 'stretch' }}>
              <Button title="Edit profile" variant="outline" size="s" href="/EditProfile" />
              <Button title="Share lookbook" size="s" onPress={() => setShareOpen(true)} />
            </ButtonRow>
          </View>

          <SectionTabs tabs={TABS} value={tab} onChange={setTab} accessibilityLabel="Profile sections" />

          {status === 'loading' ? (
            <LookGridSkeleton count={6} />
          ) : status === 'error' ? (
            <ErrorState what="your looks" onRetry={retry} style={{ paddingVertical: 40 }} />
          ) : status === 'empty' ? (
            tab === 'Looks' || tab === 'Tagged' ? (
              <EmptyState glyph="◎" title={tab === 'Looks' ? 'Pose your first look' : 'No tagged looks yet'} body={tab === 'Looks' ? 'Six angles, one outfit. The camera guides you through each one.' : 'When someone tags you in a look, it shows up here.'} actionLabel={tab === 'Looks' ? 'Open camera' : undefined} actionHref="/Capture" style={{ paddingVertical: 40 }} />
            ) : (
              <EmptyState glyph="♡" title="Nothing saved yet" body="Tap Save on any look and pick a lookbook. Make some private, share others." actionLabel="Explore looks" actionHref="/Main" style={{ paddingVertical: 40 }} />
            )
          ) : tab === 'Lookbooks' ? (
            <LookbookGrid books={BOOKS} />
          ) : (
            <LookGrid looks={GRIDS[tab]} />
          )}
        </Rise>
      </ScreenScroll>
      <TabBar active="me" />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share lookbook" url={`https://poseclip.com/@${username}`} message={`${displayName}’s lookbook on POSECLIP`} />
    </Screen>
  );
}
