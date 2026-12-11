import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ChipGrid, SwitchRow, RadioRow, CheckRow, NoticeCard, SectionHead } from '@/components/onboarding';
import { session, useSession } from '@/state/session';

/**
 * Approve account (design/ParentApprove.dc.html): what the parent sees.
 * Confirm you're an adult (card or ID check), choose the teen's settings, agree, approve or decline.
 * The teen's name comes from the session (the design shows Noor, 16).
 */
type Limit = '1 hr' | '2 hr' | '3 hr' | 'None';
const LIMITS: { key: Limit; label: string }[] = [
  { key: '1 hr', label: '1 hr' },
  { key: '2 hr', label: '2 hr' },
  { key: '3 hr', label: '3 hr' },
  { key: 'None', label: 'None' },
];

export default function ParentApproveScreen() {
  const router = useRouter();
  const displayName = useSession((s) => s.displayName);
  const teen = displayName.trim().split(/\s+/)[0] || 'Noor';
  const [step, setStep] = useState<'form' | 'approved' | 'declined'>('form');
  const [ver, setVer] = useState<'card' | 'id'>('card');
  const [lim, setLim] = useState<Limit>('2 hr');
  const [quiet, setQuiet] = useState(true);
  const [buy, setBuy] = useState(true);
  const [agree, setAgree] = useState(false);

  const approve = () => {
    if (!agree) return;
    session.set({ parentConsent: 'approved' });
    setStep('approved');
  };
  const decline = () => {
    session.set({ parentConsent: 'blocked' });
    setStep('declined');
  };

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <Header center="wordmarkText" backHref="/ParentConsent" />
          <ScreenTitle title={`Approve ${teen}`} right={<Label color={color.sub}>Parent</Label>} />
          {step === 'form' ? (
            <View>
              <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 12, marginHorizontal: 16 }}>
                {teen} (16) wants to join POSECLIP, an app for sharing outfits and shopping the pieces in them. Because {teen} is under 18, the account opens only if you approve.
              </Text>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <SectionHead>1 · Confirm you’re an adult</SectionHead>
                <View accessibilityRole="radiogroup" accessibilityLabel="Confirm you’re an adult">
                  <RadioRow label="Card check" detail="A $0 hold on your card. Nothing is charged." selected={ver === 'card'} onPress={() => setVer('card')} />
                  <RadioRow label="ID check" detail="A photo of your ID, checked by our verification partner" selected={ver === 'id'} onPress={() => setVer('id')} />
                </View>
                <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 8 }}>
                  We delete what you enter for this check as soon as it’s done.
                </Text>
              </View>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <SectionHead style={{ marginBottom: 8 }}>{`2 · Choose ${teen}’s settings`}</SectionHead>
                <Text size={15} style={{ marginBottom: 8 }}>
                  Daily time limit
                </Text>
                <ChipGrid options={LIMITS} value={lim} onChange={setLim} accessibilityLabel="Daily time limit" height={44} />
                <View style={{ marginTop: 6 }}>
                  <SwitchRow title="Quiet hours, 10:30 PM to 6:30 AM" detail="No access or notifications overnight" value={quiet} onValueChange={setQuiet} />
                  <SwitchRow title="Ask me before purchases" detail="Every order waits for your OK" value={buy} onValueChange={setBuy} />
                </View>
                <Text size={13} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
                  Always on for under-18s: private profile, only people {teen} follows can message, no personalized ads, no selling or earning.
                </Text>
              </View>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <CheckRow checked={agree} onChange={setAgree} accessibilityLabel={`I’m ${teen}’s parent or legal guardian, and I agree to the Terms and Privacy policy for this account.`}>
                  I’m {teen}’s parent or legal guardian, and I agree to the{' '}
                  <Text size={14} lineHeight={1.45} accessibilityRole="link" onPress={() => router.push('/Terms')} style={{ textDecorationLine: 'underline' }}>
                    Terms
                  </Text>{' '}
                  and{' '}
                  <Text size={14} lineHeight={1.45} accessibilityRole="link" onPress={() => router.push('/PrivacyPolicy')} style={{ textDecorationLine: 'underline' }}>
                    Privacy policy
                  </Text>{' '}
                  for this account.
                </CheckRow>
              </View>
              <View style={{ paddingTop: 12, paddingHorizontal: 16, gap: 8 }}>
                <Button title="Approve account" onPress={approve} disabled={!agree} accessibilityState={{ disabled: !agree }} style={{ height: 54, borderRadius: 27 }} />
                <Button title="Don’t approve" variant="outline" onPress={decline} style={{ height: 54, borderRadius: 27 }} />
              </View>
            </View>
          ) : step === 'approved' ? (
            <View>
              <NoticeCard style={{ marginTop: 24, marginHorizontal: 16 }} label="Approved" body={`${teen}’s account is open. You can change these settings or withdraw your approval anytime in Parent tools.`} />
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <Button title="Open Parent tools" href="/ParentTools" style={{ height: 54, borderRadius: 27 }} />
              </View>
            </View>
          ) : (
            <View>
              <NoticeCard style={{ marginTop: 24, marginHorizontal: 16 }} label="Not approved" body={`No account was made, and we’ve deleted the sign-up details ${teen} entered.`} />
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <Button
                  title="I changed my mind"
                  variant="outline"
                  onPress={() => {
                    session.set({ parentConsent: 'pending' });
                    setStep('form');
                  }}
                  style={{ height: 54, borderRadius: 27 }}
                />
              </View>
            </View>
          )}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
