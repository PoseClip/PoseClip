import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Avatar } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { UnderlineTabs, Pill } from '@/components/settings';

/**
 * Blocked & muted (design/BlockedAccounts.dc.html).
 * Two tabs; each person has an Unblock / Unmute pill that flips to Block / Mute (undo).
 * No search params.
 */
type Tab = 'blocked' | 'muted';
const LISTS: Record<Tab, [string, string, string, string][]> = {
  blocked: [
    ['Kofi Mensah', 'kofi.m', 'Blocked Nov 30', '#8E2A22'],
    ['Spam Deals', 'best.dealz.4u', 'Blocked Oct 12', '#5F5F5B'],
  ],
  muted: [
    ['Theo Grant', 'theo.g', 'Looks muted', '#2B2A28'],
    ['Lena Park', 'lena.fits', 'Looks and stories muted', '#5F5F5B'],
    ['Arc Studio', 'arcstudio', 'Drop alerts muted', '#1A1A1A'],
  ],
};
const TABS: Tab[] = ['blocked', 'muted'];
const initials = (name: string) =>
  name
    .split(' ')
    .map((x) => x[0])
    .join('')
    .slice(0, 2);

export default function BlockedAccountsScreen() {
  const [tabIndex, setTabIndex] = useState(0);
  const [undone, setUndone] = useState<Record<string, boolean>>({});
  const tab = TABS[tabIndex];
  const verb = tab === 'blocked' ? 'Unblock' : 'Unmute';
  const people = LISTS[tab];

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Blocked and muted" />
          <UnderlineTabs tabs={[`Blocked (${LISTS.blocked.length})`, `Muted (${LISTS.muted.length})`]} value={tabIndex} onChange={setTabIndex} />
          <Text size={13} lineHeight={1.5} color={color.body} style={{ marginTop: 12, marginHorizontal: 16, marginBottom: 4 }}>
            {tab === 'blocked' ? 'Blocked accounts can’t see your profile, message you or tag you. They aren’t told.' : 'Muted accounts stay followed, but their looks and alerts don’t show up for you. They aren’t told.'}
          </Text>
          <View accessibilityRole="list" style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
            {people.map(([name, handle, since, bg]) => {
              const off = !!undone[handle];
              const cta = off ? (tab === 'blocked' ? 'Block' : 'Mute') : verb;
              return (
                <View key={handle} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 8 }}>
                  <Avatar initials={initials(name)} size={44} bg={bg} fg={color.paper} />
                  <View style={{ flex: 1 }}>
                    <Text size={15} weight={500}>
                      {name}
                    </Text>
                    <Text size={12} color={color.sub}>
                      @{handle} · {off ? (tab === 'blocked' ? 'Unblocked' : 'Unmuted') : since}
                    </Text>
                  </View>
                  <Pill title={cta} tone={off ? 'outline' : 'ink'} accessibilityLabel={off ? name : `${verb} ${name}`} onPress={() => setUndone((s) => ({ ...s, [handle]: !off }))} style={{ alignSelf: 'center' }} />
                </View>
              );
            })}
          </View>
          {people.length === 0 ? (
            <Text size={14} color={color.sub} align="center" style={{ margin: 30 }}>
              No one here.
            </Text>
          ) : null}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
