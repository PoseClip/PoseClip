import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Press, Icon, Avatar, Chip, ChipRow, TabBar, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Stage, Palette } from '@/components/discover';

/**
 * Activity (design/Notifications.dc.html).
 * Tags, shop and social notifications grouped by Today / This week, each opening the
 * screen it is about. "Drops" opens the drop calendar; "Mark all read" clears the dots.
 *
 * Search params (for previewing states):
 *   state — 'loading' | 'empty' | 'error' (default: the sample activity)
 *   e.g. /Notifications?state=empty
 *
 * Tab bar (via <TabBar active="me" />): '/Main', '/Runway', '/Capture', '/Highlights', '/Profile'.
 */
const PAL: Record<string, Palette> = {
  cream: { j: '#E4DDCD', p: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  oxblood: { j: '#6E1E24', p: '#1E1E1E', skin: '#D9AE90', bg: '#D6D1C8', floor: '#2B2A28' },
  black: { j: '#1A1A1A', p: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA', floor: '#E1E1DD' },
  leather: { j: '#5E3D2B', p: '#3B2C24', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  // The design references a 'stone' look it never defines; this is the stone palette from Search.
  stone: { j: '#BDB6A8', p: '#8C8478', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
};
type Kind = 'Tags' | 'Shop' | 'Social';
type Href = '/Designer' | '/CreatorEarnings' | '/TrackPackage' | '/DropLive' | '/FollowRequests' | '/Runway' | '/Comments' | '/WelcomeOffer' | '/Main' | '/AccountStatus';
interface Note {
  id: string;
  g: 'Today' | 'This week';
  type: Kind;
  unread: boolean;
  mono: string;
  avBg: string;
  avFg: string;
  who: string;
  text: string;
  kind: string;
  when: string;
  look: keyof typeof PAL;
  href: Href;
}
const N: Note[] = [
  { id: 'n1', g: 'Today', type: 'Tags', unread: true, mono: 'MV', avBg: '#1A1A1A', avFg: '#FFFFFF', who: 'Maison Verre', text: 'verified your tag on the soft-shoulder blazer in Look 01.', kind: 'Designer tag', when: '12m', look: 'cream', href: '/Designer' },
  { id: 'n2', g: 'Today', type: 'Shop', unread: true, mono: '$', avBg: '#E4DDCD', avFg: '#1A1A1A', who: '14 people', text: 'shopped pieces from Cream Tailoring. You earned $620 in creator credit.', kind: 'Shop', when: '1h', look: 'cream', href: '/CreatorEarnings' },
  { id: 'n3', g: 'Today', type: 'Shop', unread: true, mono: 'UPS', avBg: '#1A1A1A', avFg: '#FFFFFF', who: 'Your order', text: 'from Maison Verre is out for delivery. Arrives by 8 PM.', kind: 'Delivery', when: '2h', look: 'cream', href: '/TrackPackage' },
  { id: 'n4', g: 'Today', type: 'Shop', unread: true, mono: 'MV', avBg: '#8E2A22', avFg: '#FFFFFF', who: 'Maison Verre', text: 'Winter tailoring, part 2 is live now. You set a reminder.', kind: 'Drop', when: '3h', look: 'oxblood', href: '/DropLive' },
  { id: 'n5', g: 'Today', type: 'Social', unread: true, mono: '+3', avBg: '#EDEDEA', avFg: '#1A1A1A', who: 'mira.c and 2 others', text: 'asked to follow your private lookbook.', kind: 'Follow request', when: '4h', look: 'black', href: '/FollowRequests' },
  { id: 'n6', g: 'Today', type: 'Social', unread: true, mono: 'AL', avBg: '#EDEDEA', avFg: '#1A1A1A', who: 'ava.lune', text: 'tagged you as stylist in her runway reel.', kind: 'Mention', when: '3h', look: 'oxblood', href: '/Runway' },
  { id: 'n7', g: 'This week', type: 'Social', unread: false, mono: 'KM', avBg: '#5E3D2B', avFg: '#FFFFFF', who: 'kofi.m', text: 'commented: “The 3/4 angle sells the drape.”', kind: 'Comment', when: 'Tue', look: 'leather', href: '/Comments' },
  { id: 'n8', g: 'This week', type: 'Shop', unread: false, mono: 'H', avBg: '#1A1A1A', avFg: '#FFFFFF', who: 'Halden', text: 'sent you a welcome offer: 20% off your first order. Halden pays for it.', kind: 'Offer · paid by Halden', when: 'Mon', look: 'stone', href: '/WelcomeOffer' },
  { id: 'n9', g: 'This week', type: 'Social', unread: false, mono: '10k', avBg: '#1A1A1A', avFg: '#FFFFFF', who: 'Cream Tailoring', text: 'passed 10,000 likes.', kind: 'Milestone', when: 'Mon', look: 'cream', href: '/Main' },
  { id: 'n10', g: 'This week', type: 'Tags', unread: false, mono: 'LA', avBg: '#E4DDCD', avFg: '#1A1A1A', who: 'Lune Atelier', text: 'added your look to their Winter lookbook.', kind: 'Designer', when: 'Sun', look: 'black', href: '/Designer' },
  { id: 'n11', g: 'This week', type: 'Tags', unread: false, mono: '!', avBg: '#F2F1EE', avFg: '#8E2A22', who: 'POSECLIP', text: 'removed Look 31 for a tag that didn’t match. You can appeal.', kind: 'Account', when: 'Fri', look: 'stone', href: '/AccountStatus' },
];
const FILTERS: ('All' | Kind)[] = ['All', 'Tags', 'Shop', 'Social'];
const GROUPS: Note['g'][] = ['Today', 'This week'];
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default function NotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ state?: string | string[] }>();
  const preview = first(params.state);
  const [state, setState] = useState<'loading' | 'empty' | 'error' | 'ready'>(preview === 'loading' || preview === 'empty' || preview === 'error' ? preview : 'ready');
  const [filter, setFilter] = useState<'All' | Kind>('All');
  const [read, setRead] = useState(false);

  const items = state === 'empty' ? [] : N.filter((n) => filter === 'All' || n.type === filter);
  const groups = GROUPS.map((title) => ({ title, items: items.filter((n) => n.g === title) })).filter((g) => g.items.length);

  return (
    <Screen>
      <ScreenScroll tabBar>
        <Rise>
          <View style={{ paddingTop: insets.top, paddingLeft: 4, paddingRight: 16, minHeight: insets.top + 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Press accessibilityLabel="Back to profile" onPress={() => router.navigate('/Profile')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="back" size={20} color={color.ink} strokeWidth={1.5} />
            </Press>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Press accessibilityRole="link" onPress={() => router.push('/Drops')} style={{ height: 44, paddingHorizontal: 10, justifyContent: 'center' }}>
                <Label color={color.oxblood}>Drops</Label>
              </Press>
              <Press onPress={() => setRead(true)} accessibilityState={{ disabled: read }} style={{ height: 44, paddingLeft: 10, justifyContent: 'center' }}>
                <Label>Mark all read</Label>
              </Press>
            </View>
          </View>
          <Text size={34} weight={300} accessibilityRole="header" style={{ paddingHorizontal: 16 }}>
            Activity
          </Text>
          <ChipRow accessibilityLabel="Filter activity" style={{ paddingTop: 14, paddingHorizontal: 16, paddingBottom: 6 }}>
            {FILTERS.map((f) => (
              <Chip key={f} label={f} caps selected={filter === f} onPress={() => setFilter(f)} />
            ))}
          </ChipRow>

          {state === 'loading' ? (
            <ActivityLoading />
          ) : state === 'error' ? (
            <ErrorState what="your activity" onRetry={() => setState('ready')} style={{ paddingTop: 80, paddingBottom: 40 }} />
          ) : groups.length === 0 ? (
            <EmptyState
              glyph="◎"
              title="Nothing here yet"
              body="When someone tags you, shops from your looks or asks to follow you, you’ll see it here."
              actionLabel="Back to the feed"
              actionHref="/Main"
              style={{ paddingTop: 80, paddingBottom: 40 }}
            />
          ) : (
            groups.map((g) => (
              <View key={g.title} style={{ paddingTop: 14, paddingHorizontal: 16 }}>
                <Label weight={500} letterSpacing={1.5} accessibilityRole="header" style={{ paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink }}>
                  {g.title}
                </Label>
                {g.items.map((n) => (
                  <NoteRow key={n.id} n={n} unread={n.unread && !read} onPress={() => router.push(n.href)} />
                ))}
              </View>
            ))
          )}
          <View style={{ height: 24 }} />
        </Rise>
      </ScreenScroll>
      <TabBar active="me" />
    </Screen>
  );
}

function NoteRow({ n, unread, onPress }: { n: Note; unread: boolean; onPress: () => void }) {
  return (
    <Press
      accessibilityRole="link"
      accessibilityLabel={`${unread ? 'Unread. ' : ''}${n.who} ${n.text} ${n.kind}, ${n.when}`}
      pressScale={1}
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}
    >
      <View style={{ width: 40, height: 40 }}>
        <Avatar initials={n.mono} size={40} bg={n.avBg} fg={n.avFg} />
        {unread ? <View style={{ position: 'absolute', top: 0, right: 0, width: 9, height: 9, borderRadius: 5, backgroundColor: color.oxblood, borderWidth: 2, borderColor: color.paper }} /> : null}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={14} lineHeight={1.35}>
          <Text size={14} weight={600} lineHeight={1.35}>
            {n.who}
          </Text>{' '}
          {n.text}
        </Text>
        <Text size={11} color={color.sub}>
          {n.kind} · {n.when}
        </Text>
      </View>
      <Stage look={PAL[n.look]} width={46} height={60} />
    </Press>
  );
}

/** Gray shapes where the rows will be (design/AppStates: loading). */
function ActivityLoading() {
  return (
    <View accessibilityLabel="Loading activity" style={{ paddingTop: 14, paddingHorizontal: 16, gap: 12 }}>
      <Skeleton height={12} width="30%" />
      {[0, 1, 2, 3, 4].map((i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 }}>
          <Skeleton height={40} width={40} radius={20} />
          <View style={{ flex: 1, gap: 8 }}>
            <Skeleton height={12} width="85%" />
            <Skeleton height={10} width="40%" />
          </View>
          <Skeleton height={60} width={46} radius={0} />
        </View>
      ))}
    </View>
  );
}
