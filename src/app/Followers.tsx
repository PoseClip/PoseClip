import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Press, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { useSession } from '@/state/session';
import { SectionTabs, PersonRow, PersonRowSkeleton, FollowButton, useListLoad } from '@/components/profile';

/**
 * Followers & following (design/Followers.dc.html). Two tabs, search, and a
 * Follow back / Follow / Following pill per person. Brands and designers open
 * /Designer, everyone else /PersonProfile. "Requests 3" opens /FollowRequests.
 *
 * Route params (for previewing states, not in the design):
 *   state = loading | empty | error   forces the list state.
 */
const TABS = ['12.4k Followers', '318 Following'] as const;
type Tab = (typeof TABS)[number];
const PEOPLE: [string, string, string, string][] = [
  ['Ama Boateng', 'ama.b', 'Stylist', '#5E3D2B'],
  ['Maison Verre', 'maisonverre', 'Brand', '#1A1A1A'],
  ['Kofi Mensah', 'kofi.m', '112 looks', '#8E2A22'],
  ['Lena Park', 'lena.fits', 'Creator', '#5F5F5B'],
  ['Theo Grant', 'theo.g', '24 looks', '#2B2A28'],
  ['Studio Halden', 'halden', 'Designer', '#8E2A22'],
  ['Rae Okafor', 'rae.okafor', 'Model', '#5E3D2B'],
  ['June Ito', 'june.ito', '61 looks', '#5F5F5B'],
];

export default function FollowersScreen() {
  const router = useRouter();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const username = useSession((s) => s.username);
  const [tab, setTab] = useState<Tab>(TABS[0]);
  const [query, setQuery] = useState('');
  const [f, setF] = useState<Record<string, boolean>>({ 'ama.b': true, maisonverre: true, halden: true, 'kofi.m': false });
  const followersTab = tab === TABS[0];
  const list = (followersTab ? PEOPLE : PEOPLE.filter((_, i) => i % 2 === 0)).filter(([name, handle]) => {
    const q = query.trim().toLowerCase();
    return !q || name.toLowerCase().includes(q) || handle.includes(q);
  });
  const { status, retry } = useListLoad(state === 'empty' ? 0 : list.length, state);

  return (
    <Screen>
      <Header
        backHref="/Profile"
        right={
          <Press accessibilityLabel="Requests, 3 waiting" onPress={() => router.push('/FollowRequests')} style={{ height: 44, paddingHorizontal: 12, justifyContent: 'center' }}>
            <Label color={color.oxblood}>Requests 3</Label>
          </Press>
        }
      />
      <ScreenScroll>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16 }}>
            <Text size={30} weight={300} accessibilityRole="header">
              {username}
            </Text>
          </View>
          <SectionTabs tabs={TABS} value={tab} onChange={setTab} variant="tablist" />
          <View style={{ paddingTop: 12, paddingHorizontal: 16, paddingBottom: 4 }}>
            <TextInput
              accessibilityLabel="Search people"
              placeholder="Search"
              placeholderTextColor={color.placeholder}
              selectionColor={color.oxblood}
              value={query}
              onChangeText={setQuery}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              style={{ height: 44, borderRadius: 22, backgroundColor: color.surface, paddingHorizontal: 16, fontFamily: font.regular, fontSize: 14, color: color.ink }}
            />
          </View>
          <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
            {status === 'loading' ? (
              <PersonRowSkeleton count={6} />
            ) : status === 'error' ? (
              <ErrorState what="people" onRetry={retry} style={{ paddingVertical: 40 }} />
            ) : status === 'empty' ? (
              query ? (
                <EmptyState glyph="?" title={`No results for “${query.trim()}”`} body="Check the spelling, or try a name or @handle." style={{ paddingVertical: 40 }} />
              ) : (
                <EmptyState glyph="◎" title={followersTab ? 'No followers yet' : 'Not following anyone yet'} body={followersTab ? 'Post a look and share your lookbook to be found.' : 'Follow stylists and designers to build your feed.'} actionLabel={followersTab ? undefined : 'Find people'} actionHref="/FollowRequests" style={{ paddingVertical: 40 }} />
              )
            ) : (
              <View accessibilityRole="list">
                {list.map(([name, handle, note, tone]) => {
                  const on = followersTab ? !!f[handle] : f[handle] !== false;
                  return (
                    <PersonRow
                      key={handle}
                      name={name}
                      meta={`@${handle} · ${note}`}
                      tone={tone}
                      href={/Brand|Designer/.test(note) ? '/Designer' : '/PersonProfile'}
                      right={<FollowButton on={on} offLabel={followersTab ? 'Follow back' : 'Follow'} name={name} onPress={() => setF((s) => ({ ...s, [handle]: !on }))} />}
                    />
                  );
                })}
              </View>
            )}
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
