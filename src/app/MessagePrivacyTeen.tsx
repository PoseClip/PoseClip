import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Section, SectionTitle, Row } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { canMessage } from '@/lib/rules/account';
import { RadioRow, SwitchRow, Note } from '@/components/settings';

/**
 * Settings · who can message you, under 18 (design/MessagePrivacyTeen.dc.html).
 * "Everyone" is locked (dimmed, not selectable) because under-18 accounts can only be
 * messaged by people they follow (lib/rules/account canMessage). Default: People you follow.
 * No search params.
 */
type Who = 'all' | 'follow' | 'none';
const OPTIONS: { key: Who; label: string; sub: string }[] = [
  { key: 'all', label: 'Everyone', sub: 'Available when you turn 18' },
  { key: 'follow', label: 'People you follow', sub: 'Plus sellers you’ve ordered from' },
  { key: 'none', label: 'No one', sub: 'Only order updates and support' },
];
/** A stranger (not followed) may not message a 16–17 account even with "Everyone" set, so that option is locked. */
const EVERYONE_LOCKED = !canMessage({ recipientBand: '16-17', recipientFollowsSender: false, recipientSetting: 'everyone', blocked: false });

export default function MessagePrivacyTeenScreen() {
  const [who, setWho] = useState<Who>('follow');
  const [req, setReq] = useState(true);
  const [filter, setFilter] = useState(true);

  return (
    <Screen>
      <Header center="wordmarkText" backHref="/Settings" backLabel="Back to settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Messages" right={<Label color={color.sub}>Privacy</Label>} />
          <Note icon="lock" style={{ marginTop: 14, marginHorizontal: 16, paddingVertical: 12 }}>
            Because you’re under 18, only people you follow can message you. You can open this up when you turn 18.
          </Note>
          <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <SectionTitle>Who can message you</SectionTitle>
            <View accessibilityRole="radiogroup" accessibilityLabel="Who can message you">
              {OPTIONS.map((o) => {
                const locked = o.key === 'all' && EVERYONE_LOCKED;
                return <RadioRow key={o.key} label={o.label} detail={o.sub} selected={who === o.key} locked={locked} onPress={() => setWho(o.key)} />;
              })}
            </View>
          </View>
          {who === 'all' ? (
            <Section title="Message requests">
              <SwitchRow title="Send to Requests first" detail="Messages from people you don’t follow wait in Requests until you accept" value={req} onValueChange={setReq} minHeight={64} />
              <SwitchRow title="Hide offensive requests" detail="Requests with words often used to harass go to a hidden folder" value={filter} onValueChange={setFilter} minHeight={64} />
            </Section>
          ) : null}
          <Section>
            <Row title="Blocked and muted" value="2" href="/BlockedAccounts" minHeight={56} />
          </Section>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 14, marginHorizontal: 16 }}>
            Sellers you’ve bought from can still message you about an open order, and POSECLIP support can always reach you. Messages from anyone else aren’t delivered.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
