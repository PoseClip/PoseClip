import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, ButtonRow, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ChipGrid, SwitchRow, SectionHead } from '@/components/onboarding';
import { REGIONS, Region, needsPrivacyChoices } from '@/lib/rules/account';
import { session, useSession } from '@/state/session';

/**
 * Privacy choices (design/PrivacyChoices.dc.html).
 * Region decides whether optional uses start on (US) or off (opt-in elsewhere). Reject all / Accept all /
 * Save my choices → Interests. Back goes to Settings, where this screen also lives.
 */
type ChoiceKey = 'need' | 'feed' | 'stats' | 'ads' | 'share';

export default function PrivacyChoicesScreen() {
  const router = useRouter();
  const sessionRegion = useSession((s) => s.region);
  const [reg, setReg] = useState<Region>(sessionRegion);
  const [ch, setCh] = useState<Partial<Record<ChoiceKey, boolean>> | null>(null);
  const optIn = needsPrivacyChoices(reg);

  const rows: { key: ChoiceKey; label: string; sub: string; def: boolean }[] = [
    { key: 'need', label: 'Needed to run POSECLIP', sub: 'Sign-in, orders, safety, fraud checks. Always on.', def: true },
    { key: 'feed', label: 'Personalized feed', sub: 'Looks ranked by what you view and save. Off: newest from people you follow.', def: !optIn },
    { key: 'stats', label: 'Analytics', sub: 'How the app is used, so we can fix and improve it.', def: !optIn },
    { key: 'ads', label: 'Sponsored looks in results', sub: 'Sponsored looks may match the filters you choose while browsing. Never your saved fit profile or past activity, and never for under-18s.', def: !optIn },
    {
      key: 'share',
      label: reg === 'us' ? 'Sell or share my data' : 'Share with ad partners',
      sub: reg === 'us' ? 'Off = Do not sell or share. Global Privacy Control turns this off for you.' : 'Ad partners measure promoted looks.',
      def: false,
    },
  ];
  const value = (r: (typeof rows)[number]) => (r.key === 'need' ? true : (ch?.[r.key] ?? r.def));
  const setAll = (v: boolean) => setCh({ feed: v, stats: v, ads: v, share: v });

  const save = () => {
    session.set({ region: reg });
    router.push('/Interests');
  };

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <Header backHref="/Settings" />
          <ScreenTitle
            title="Privacy choices"
            right={
              <Label color={color.sub}>
                Your data
              </Label>
            }
          />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            Choose what POSECLIP may use. You can change this anytime in Settings › Privacy choices.
          </Text>
          <View style={{ paddingTop: 14, paddingHorizontal: 16 }}>
            <SectionHead style={{ marginBottom: 6 }}>Where you live</SectionHead>
            <ChipGrid
              options={REGIONS}
              value={reg}
              onChange={(k) => {
                setReg(k);
                setCh(null);
              }}
              accessibilityLabel="Where you live"
              height={40}
            />
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 8 }} accessibilityLiveRegion="polite">
              {optIn ? 'Here everything optional starts off until you turn it on.' : 'Optional uses start on. Turn any of them off here.'}
            </Text>
          </View>
          <View style={{ paddingTop: 12, paddingHorizontal: 16 }}>
            <SectionHead style={{ marginBottom: 6 }}>Your choices</SectionHead>
            {rows.map((r) => (
              <SwitchRow key={r.key} title={r.label} detail={r.sub} value={value(r)} locked={r.key === 'need'} onValueChange={(v) => setCh({ ...(ch ?? {}), [r.key]: v })} />
            ))}
          </View>
          <ButtonRow style={{ paddingTop: 14, paddingHorizontal: 16 }}>
            <Button title="Reject all" variant="outline" onPress={() => setAll(false)} style={{ height: 54, borderRadius: 27 }} />
            <Button title="Accept all" variant="outline" onPress={() => setAll(true)} style={{ height: 54, borderRadius: 27 }} />
          </ButtonRow>
          <View style={{ paddingTop: 8, paddingHorizontal: 16 }}>
            <Button title="Save my choices" onPress={save} style={{ height: 54, borderRadius: 27 }} />
          </View>
          <View style={{ marginTop: 10, marginHorizontal: 16 }}>
            <Text size={12} lineHeight={1.5} color={color.sub}>
              POSECLIP LLC, 618 East South Street, Suite 500, Orlando, FL 32801, decides how your data is used. EU representative: [name, address]. UK representative: [name, address]. Person in charge of personal information (Canada): Monexiom’s CEO, privacy@poseclip.com. Data moves to the US under the EU–US Data Privacy Framework or standard contractual clauses. You can see, correct, download or delete your data, object to its use, withdraw consent, and complain to your data protection authority.
            </Text>
            <Press accessibilityRole="link" onPress={() => router.push('/PrivacyPolicy')} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
              <Text size={12} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                Privacy policy
              </Text>
            </Press>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
