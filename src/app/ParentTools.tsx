import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, ButtonRow, Press, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ChipGrid, SwitchRow, NoticeCard, SectionHead } from '@/components/onboarding';
import { session, useSession } from '@/state/session';

/**
 * Parent tools (design/ParentTools.dc.html).
 * A purchase waiting for approval, daily time limit and quiet hours, purchase approval, the teen's
 * always-on privacy settings, and withdrawing approval (confirm → account closed).
 */
type Limit = '1 hr' | '2 hr' | '3 hr' | 'None';
const LIMITS: { key: Limit; label: string }[] = [
  { key: '1 hr', label: '1 hr' },
  { key: '2 hr', label: '2 hr' },
  { key: '3 hr', label: '3 hr' },
  { key: 'None', label: 'None' },
];
const RED = '#B3261E';

export default function ParentToolsScreen() {
  const displayName = useSession((s) => s.displayName);
  const teen = displayName.trim().split(/\s+/)[0] || 'Noor';
  const [step, setStep] = useState<'main' | 'confirm' | 'closed'>('main');
  const [lim, setLim] = useState<Limit>('2 hr');
  const [quiet, setQuiet] = useState(true);
  const [buy, setBuy] = useState(true);
  const [req, setReq] = useState<'open' | 'ok' | 'no'>('open');

  const privacy: [string, string][] = [
    ['Profile', 'Private'],
    ['Who can message', `People ${teen} follows`],
    ['Personalized ads', 'Off'],
    ['Selling and earning', 'Off'],
  ];

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <Header center="wordmarkText" backHref="/ParentApprove" />
          <ScreenTitle title="Parent tools" right={<Label color={color.sub}>{teen}</Label>} />
          {step === 'main' ? (
            <View>
              <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 12, marginHorizontal: 16 }}>
                {teen}, 16 · account approved by you. {teen} can see what you’ve set here.
              </Text>
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <SectionHead>Waiting for you</SectionHead>
                {req === 'open' ? (
                  <View style={{ marginTop: 6, padding: 14, borderWidth: 1, borderColor: color.ink, borderRadius: 16, gap: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                      <Text size={15} style={{ flex: 1 }}>
                        Square-toe loafer · size 38
                      </Text>
                      <Text size={15}>$325</Text>
                    </View>
                    <Text size={12} color={color.sub}>
                      From Lune Atelier · requested today 4:12 PM
                    </Text>
                    <ButtonRow>
                      <Button title="Decline" variant="outline" size="m" onPress={() => setReq('no')} style={{ height: 44, borderRadius: 22 }} />
                      <Button title="Approve" size="m" onPress={() => setReq('ok')} style={{ height: 44, borderRadius: 22 }} />
                    </ButtonRow>
                  </View>
                ) : (
                  <Text size={14} color={color.body} style={{ marginTop: 6 }} accessibilityLiveRegion="polite">
                    {req === 'ok' ? 'Approved. Lune Atelier will ship the loafer.' : `Declined. ${teen} was not charged.`}
                  </Text>
                )}
              </View>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <SectionHead style={{ marginBottom: 8 }}>Time</SectionHead>
                <Text size={15} style={{ marginBottom: 8 }}>
                  Daily time limit
                </Text>
                <ChipGrid options={LIMITS} value={lim} onChange={setLim} accessibilityLabel="Daily time limit" height={44} />
                <View style={{ marginTop: 6 }}>
                  <SwitchRow title="Quiet hours, 10:30 PM to 6:30 AM" detail="No access or notifications overnight" value={quiet} onValueChange={setQuiet} />
                </View>
                <Text size={13} color={color.body} style={{ paddingTop: 10 }}>
                  Used today: 48 min
                </Text>
              </View>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <SectionHead>Purchases</SectionHead>
                <SwitchRow title="Ask me before purchases" detail="Every order waits for your OK" value={buy} onValueChange={setBuy} />
              </View>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <SectionHead>{`${teen}’s privacy settings`}</SectionHead>
                {privacy.map(([label, value]) => (
                  <View key={label} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
                    <Text size={15}>{label}</Text>
                    <Text size={14} color={color.sub}>
                      {value}
                    </Text>
                  </View>
                ))}
                <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 8 }}>
                  These stay on until {teen} turns 18.
                </Text>
              </View>
              <View style={{ paddingTop: 22, paddingHorizontal: 16 }}>
                <Press
                  accessibilityLabel="Withdraw approval"
                  pressScale={1}
                  onPress={() => setStep('confirm')}
                  style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}
                >
                  <Text size={15} color={RED}>
                    Withdraw approval
                  </Text>
                  <Icon name="chevronRight" size={16} color={color.sub} />
                </Press>
              </View>
            </View>
          ) : step === 'confirm' ? (
            <View>
              <Text size={26} weight={300} lineHeight={1.1} accessibilityRole="header" style={{ marginTop: 22, marginHorizontal: 16 }}>
                Withdraw approval?
              </Text>
              <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 12, marginHorizontal: 16 }}>
                {teen}’s account will be closed right away. Open orders still arrive or are refunded, and {teen}’s data is deleted within 30 days.
              </Text>
              <View style={{ paddingTop: 18, paddingHorizontal: 16, gap: 8 }}>
                <Button
                  title="Withdraw and close account"
                  onPress={() => {
                    session.set({ parentConsent: 'blocked' });
                    setStep('closed');
                  }}
                  style={{ height: 54, borderRadius: 27, backgroundColor: RED }}
                />
                <Button title="Keep account" variant="outline" onPress={() => setStep('main')} style={{ height: 54, borderRadius: 27 }} />
              </View>
            </View>
          ) : (
            <NoticeCard style={{ marginTop: 24, marginHorizontal: 16 }} label="Account closed" body={`We’ve told ${teen}. Their data will be deleted within 30 days.`} />
          )}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
