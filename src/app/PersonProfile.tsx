import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { Screen, ScreenScroll, Header, TabBar, Press, Icon, Button, Sheet, Wordmark, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { canMessage, type AgeBand } from '@/lib/rules/account';
import { ProfileRing, StatsBar, SectionTabs, FollowButton, LookGrid, LookGridSkeleton, LookbookGrid, ShareSheet, useListLoad, look, PAL, type LookTileData, type LookbookData } from '@/components/profile';

/**
 * Another person's profile (design/PersonProfile.dc.html): follow / request,
 * message, share, and More (copy link, mute, restrict, report, block). Tab bar, none active.
 *
 * Tab bar (via <TabBar />, no active tab): '/Main', '/Runway', '/Capture', '/Highlights', '/Profile'.
 * Look tiles (via LookGrid/ProfileRing): six-angle looks open '/Angles', others '/Main'.
 * Share profile (via ShareSheet): '/NewMessage'.
 *
 * Route params:
 *   account = Public | Private   design prop "Account"; default Public. Private hides the
 *                                looks until you follow and turns Follow into "Request to follow".
 *   age     = 18+ | 16-17        the person's age band (default 18+). Under-18 accounts can only
 *                                be messaged by people they follow (canMessage), so Message is
 *                                disabled unless they follow you: /PersonProfile?age=16-17
 *   state   = loading | empty | error   forces the grid's list state.
 */
const TABS = ['Looks', 'Lookbooks', 'Tagged'] as const;
type Tab = (typeof TABS)[number];
const PERSON = { name: 'Lena Park', handle: 'lena.fits', meta: 'Creator · Los Angeles', bio: 'Soft tailoring, one color head to toe. Six angles on everything.', followsYou: false };

const paid = (list: LookTileData[]) => list.map((x, i) => ({ ...x, paid: !x.multi && i % 3 === 1 }));
const GRIDS: Record<Exclude<Tab, 'Lookbooks'>, LookTileData[]> = {
  Looks: paid([
    look('l1', 'stone', { multi: true, href: '/Angles', name: 'Stone tailoring, six angles' }),
    look('l2', 'mint'),
    look('l3', 'black', { angle: 'Detail' }),
    look('l4', 'cream', { badge: 'Clip' }),
    look('l5', 'oxblood', { multi: true, href: '/Angles', name: 'Oxblood evening, six angles' }),
    look('l6', 'leather', { angle: 'Detail' }),
    look('l7', 'stone', { angle: 'Back' }),
    look('l8', 'cream', { angle: 'Detail' }),
    look('l9', 'black', { multi: true, href: '/Angles', name: 'Black column, six angles' }),
  ]),
  Tagged: paid([look('t1', 'black', { badge: '@ava.lune' }), look('t2', 'oxblood', { badge: '@maisonverre' }), look('t3', 'mint'), look('t4', 'cream', { angle: 'Detail' }), look('t5', 'leather', { badge: '@kofi.m' }), look('t6', 'stone')]),
};
const BOOKS: LookbookData[] = [
  { key: 'b1', tone: PAL.stone, title: 'One color', meta: '18 looks' },
  { key: 'b2', tone: PAL.mint, title: 'LA spring', meta: '11 looks' },
  { key: 'b3', tone: PAL.black, title: 'Evening', meta: '7 looks' },
  { key: 'b4', tone: PAL.cream, title: 'Workwear', meta: '9 looks' },
];
const RING: (LookTileData | null)[] = [
  look('r1', 'stone', { name: 'Stone tailoring' }),
  look('r2', 'mint', { name: 'LA spring' }),
  look('r3', 'black', { angle: '3/4', name: 'Black column' }),
  look('r4', 'oxblood', { angle: 'Detail', name: 'Oxblood detail' }),
  null,
  look('r5', 'cream', { name: 'Cream workwear' }),
  look('r6', 'leather', { angle: 'Back', name: 'Leather back' }),
  look('r7', 'stone', { angle: 'Detail', name: 'Stone detail' }),
  look('r8', 'mint', { angle: '3/4', name: 'Mint 3/4' }),
];

export default function PersonProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ account?: string; age?: string; state?: string }>();
  const privateAccount = params.account === 'Private';
  const band: AgeBand = params.age === '16-17' ? '16-17' : '18+';
  const [tab, setTab] = useState<Tab>('Looks');
  const [following, setFollowing] = useState(false);
  const [requested, setRequested] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [muted, setMuted] = useState(false);
  const [restricted, setRestricted] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [shareOpen, setShareOpen] = useState(false);

  const priv = privateAccount && !following;
  const on = following || requested;
  const followLabel = following ? 'Following' : privateAccount ? (requested ? 'Requested' : 'Request to follow') : 'Follow';
  const items = tab === 'Lookbooks' ? BOOKS : GRIDS[tab];
  const { status, retry } = useListLoad(params.state === 'empty' ? 0 : items.length, params.state);
  const messageable = canMessage({ recipientBand: band, recipientFollowsSender: PERSON.followsYou, recipientSetting: 'everyone', blocked: false });

  const follow = () => {
    if (following) setConfirm(true);
    else if (privateAccount) setRequested((r) => !r);
    else setFollowing(true);
  };
  const opts: { label: string; sub: string; go: () => void }[] = [
    {
      label: 'Copy profile link',
      sub: `poseclip.com/@${PERSON.handle}`,
      go: () => {
        void Clipboard.setStringAsync(`https://poseclip.com/@${PERSON.handle}`).catch(() => undefined);
        setToast('Link copied');
      },
    },
    {
      label: muted ? 'Unmute' : 'Mute',
      sub: 'Hide her looks from your feed. She isn’t told.',
      go: () => {
        setMuted((m) => !m);
        setMoreOpen(false);
      },
    },
    {
      label: restricted ? 'Remove restriction' : 'Restrict',
      sub: 'Her comments need your OK. She isn’t told.',
      go: () => {
        setRestricted((r) => !r);
        setMoreOpen(false);
      },
    },
  ];

  return (
    <Screen>
      <ScreenScroll tabBar>
        <Rise>
          <Header
            backHref="/Followers"
            center={
              <View style={{ alignSelf: 'stretch', alignItems: 'flex-start' }}>
                <Wordmark />
              </View>
            }
            right={
              <View style={{ flexDirection: 'row' }}>
                <Press accessibilityLabel="Share profile" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="shareUp" size={19} strokeWidth={1.4} />
                </Press>
                <Press
                  accessibilityLabel="More: copy link, mute, restrict, report or block"
                  onPress={() => {
                    setToast('');
                    setMoreOpen(true);
                  }}
                  style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Icon name="more" size={20} />
                </Press>
              </View>
            }
          />

          <ProfileRing tiles={RING} isPrivate={priv} portrait={{ bg: '#D9D2C3', jacket: color.sub, shirt: color.figureCloth, skin: '#8A5A44' }} />

          <View style={{ alignItems: 'center', gap: 4, paddingTop: 14, paddingHorizontal: 16 }}>
            <Text size={24} accessibilityRole="header">
              {PERSON.name}
            </Text>
            <Text size={13} color={color.sub}>
              @{PERSON.handle} · {PERSON.meta}
            </Text>
            <Text size={13} lineHeight={1.45} color={color.body} align="center" style={{ marginTop: 6, maxWidth: 300 }}>
              {PERSON.bio}
            </Text>
            <View style={{ marginTop: 6, height: 22, paddingHorizontal: 9, borderRadius: 4, backgroundColor: color.surface, justifyContent: 'center' }}>
              <Text size={11}>Creator · earns commission on tagged pieces</Text>
            </View>
            <StatsBar
              style={{ marginTop: 14, alignSelf: 'stretch' }}
              stats={[
                { value: '142', label: 'Looks' },
                { value: following ? '12,401' : '12,400', label: 'Followers', href: '/Followers' },
                { value: '318', label: 'Following', href: '/Followers' },
              ]}
            />
            <View style={{ flexDirection: 'row', gap: 8, alignSelf: 'stretch', marginTop: 12 }}>
              <FollowButton on={on} onLabel={followLabel} offLabel={followLabel} onPress={follow} name={`@${PERSON.handle}`} size="m" style={{ flex: 1 }} />
              <Button title="Message" variant="outline" size="s" href="/Chat" disabled={!messageable} accessibilityHint={messageable ? undefined : 'Only people she follows can message her'} style={{ flex: 1 }} />
            </View>

            {confirm ? (
              <View accessibilityRole="alert" accessibilityLabel={`Unfollow ${PERSON.handle}?`} style={{ alignSelf: 'stretch', marginTop: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: color.surface, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text size={13} style={{ flex: 1 }}>
                  Unfollow @{PERSON.handle}? Her looks leave your feed. She isn’t told.
                </Text>
                <Press onPress={() => setConfirm(false)} style={{ height: 34, paddingHorizontal: 12, borderRadius: 17, borderWidth: 1, borderColor: color.lineStrong, backgroundColor: color.paper, justifyContent: 'center' }}>
                  <Text size={12}>Keep</Text>
                </Press>
                <Press
                  onPress={() => {
                    setFollowing(false);
                    setConfirm(false);
                  }}
                  style={{ height: 34, paddingHorizontal: 12, borderRadius: 17, backgroundColor: color.ink, justifyContent: 'center' }}
                >
                  <Text size={12} color={color.paper}>
                    Unfollow
                  </Text>
                </Press>
              </View>
            ) : null}
            {muted ? (
              <Note>
                Muted. Her looks won’t show in your feed. She isn’t told.{' '}
                <Text size={13} onPress={() => setMuted(false)} accessibilityRole="button" style={{ textDecorationLine: 'underline' }}>
                  Unmute
                </Text>
              </Note>
            ) : null}
            {restricted ? (
              <Note>
                Restricted. Her comments on your looks need your OK, and her messages go to requests.{' '}
                <Text size={13} onPress={() => setRestricted(false)} accessibilityRole="button" style={{ textDecorationLine: 'underline' }}>
                  Undo
                </Text>
              </Note>
            ) : null}
          </View>

          {priv ? (
            <View style={{ marginTop: 20, marginHorizontal: 16, marginBottom: 28, paddingVertical: 26, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink, alignItems: 'center' }}>
              <Icon name="lock" size={28} strokeWidth={1.4} />
              <Text size={17} style={{ marginTop: 8 }}>
                This account is private
              </Text>
              <Text size={13} color={color.sub} align="center" style={{ marginTop: 4 }} accessibilityLiveRegion="polite">
                {requested ? 'Request sent. You’ll see her looks once she accepts.' : 'Follow her to see her looks and lookbooks.'}
              </Text>
            </View>
          ) : (
            <>
              <SectionTabs tabs={TABS} value={tab} onChange={setTab} accessibilityLabel="Profile sections" />
              {status === 'loading' ? (
                <LookGridSkeleton count={6} />
              ) : status === 'error' ? (
                <ErrorState what="her looks" onRetry={retry} style={{ paddingVertical: 40 }} />
              ) : status === 'empty' ? (
                <EmptyState glyph="◎" title="No looks yet" body={`@${PERSON.handle} hasn’t posted a look yet.`} style={{ paddingVertical: 40 }} />
              ) : tab === 'Lookbooks' ? (
                <LookbookGrid books={BOOKS} />
              ) : (
                <LookGrid looks={GRIDS[tab]} />
              )}
            </>
          )}
        </Rise>
      </ScreenScroll>
      <TabBar />

      <Sheet visible={moreOpen} onClose={() => setMoreOpen(false)} title={`Options for ${PERSON.handle}`} handle={false} style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Label letterSpacing={1.5} color={color.sub}>
            @{PERSON.handle}
          </Label>
          <Press accessibilityLabel="Close" onPress={() => setMoreOpen(false)} style={{ width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" size={18} strokeWidth={1.6} />
          </Press>
        </View>
        {opts.map((o) => (
          <Press key={o.label} pressScale={1} accessibilityLabel={`${o.label}. ${o.sub}`} onPress={o.go} style={{ minHeight: 54, paddingVertical: 6, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#F0EFEC' }}>
            <Text size={15}>{o.label}</Text>
            <Text size={12} color={color.sub}>
              {o.sub}
            </Text>
          </Press>
        ))}
        <Press
          pressScale={1}
          accessibilityRole="link"
          onPress={() => {
            setMoreOpen(false);
            router.push('/Report');
          }}
          style={{ minHeight: 52, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#F0EFEC' }}
        >
          <Text size={15} color={color.oxblood}>
            Report @{PERSON.handle}
          </Text>
        </Press>
        <Press
          pressScale={1}
          accessibilityRole="link"
          onPress={() => {
            setMoreOpen(false);
            router.push('/Block');
          }}
          style={{ minHeight: 52, justifyContent: 'center' }}
        >
          <Text size={15} color={color.oxblood}>
            Block @{PERSON.handle}
          </Text>
        </Press>
        <Text size={13} color={color.success} accessibilityLiveRegion="polite" style={{ marginTop: 6, minHeight: 18 }}>
          {toast}
        </Text>
      </Sheet>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share profile" url={`https://poseclip.com/@${PERSON.handle}`} message={`${PERSON.name} on POSECLIP`} />
    </Screen>
  );
}

/** Muted / Restricted notice under the buttons. */
function Note({ children }: { children: React.ReactNode }) {
  return (
    <View accessibilityLiveRegion="polite" style={{ alignSelf: 'stretch', marginTop: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: color.line }}>
      <Text size={13} color={color.sub}>
        {children}
      </Text>
    </View>
  );
}
