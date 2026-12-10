import React, { useState } from 'react';
import { View } from 'react-native';
import { Redirect } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Section, SectionTitle, Row } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useSession } from '@/state/session';
import { RadioRow, SwitchRow, LinkRow } from '@/components/settings';

/**
 * Settings · who can message you (design/MessagePrivacy.dc.html).
 * Everyone / People you follow / No one; with Everyone, the Message requests switches show.
 * Links to Blocked and muted and to the teen explainer. Under-18 sessions are sent to
 * MessagePrivacyTeen, where messaging is locked to people they follow (lib/rules/account canMessage).
 * No search params.
 */
type Who = 'all' | 'follow' | 'none';
const WHO_OPTIONS: { key: Who; label: string; sub: string }[] = [
  { key: 'all', label: 'Everyone', sub: 'Anyone on POSECLIP' },
  { key: 'follow', label: 'People you follow', sub: 'Plus sellers you’ve ordered from' },
  { key: 'none', label: 'No one', sub: 'Only order updates and support' },
];

export default function MessagePrivacyScreen() {
  const ageBand = useSession((s) => s.ageBand);
  const [who, setWho] = useState<Who>('all');
  const [req, setReq] = useState(true);
  const [filter, setFilter] = useState(true);

  if (ageBand !== '18+') return <Redirect href="/MessagePrivacyTeen" />;

  return (
    <Screen>
      <Header center="wordmarkText" backHref="/Settings" backLabel="Back to settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Messages" right={<Label color={color.sub}>Privacy</Label>} />
          <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <SectionTitle>Who can message you</SectionTitle>
            <View accessibilityRole="radiogroup" accessibilityLabel="Who can message you">
              {WHO_OPTIONS.map((o) => (
                <RadioRow key={o.key} label={o.label} detail={o.sub} selected={who === o.key} onPress={() => setWho(o.key)} />
              ))}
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
            Sellers you’ve bought from can always message you about an open order, and POSECLIP support can always reach you. If you’re under 18, only people you follow can message you.
          </Text>
          <LinkRow title="How messages work for teen accounts" href="/MessagePrivacyTeen" align="left" style={{ marginHorizontal: 16 }} />
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
