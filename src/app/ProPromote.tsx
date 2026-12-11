import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CREATOR_SHARE_OF_FEE, PRO_TRIAL_DAYS } from '@/lib/rules';
import { usePlan, ProLocked, HubTitle, OptionPills, RadioLookRow, StatusNote, CtaBar, CtaButton, useCtaBarHeight } from '@/components/protools';

/**
 * Promote a look (design/ProPromote.dc.html).
 * Pick one of the looks that wear the piece, who to show it to and for how long.
 * Pro: "Ask @creator to approve" → "Waiting for @creator ›" → "Promoted ✓", with
 * the matching status note and promotions left. Free: locked banner and
 * "Unlock with Pro · 14 days free" → /ProPlans.
 *
 * Search params: plan = Free | Pro (design default Free; without the param the session plan is used).
 * Back → /Sellers.
 */
const LOOKS = [
  { id: 'noor', by: '@noor.wears', meta: 'Cream Tailoring · 3 sales this week', tone: '#CBCBC7' },
  { id: 'ava', by: '@ava.lune', meta: 'Brown on brown · 2 sales', tone: '#D6D1C8' },
  { id: 'kofi', by: '@kofi.m', meta: 'Black column · 1 sale', tone: '#EDEDEA' },
];
const AUD = ['Shoppers into shoes', 'Near Lisbon', 'Everyone'];
const LEN = ['3 days', '7 days'];

export default function ProPromoteScreen() {
  const { plan } = useLocalSearchParams<{ plan?: string }>();
  const free = usePlan(plan) === 'Free';
  const barH = useCtaBarHeight();
  const [look, setLook] = useState('noor');
  const [aud, setAud] = useState(0);
  const [len, setLen] = useState(1);
  const [step, setStep] = useState(0);
  const l = LOOKS.find((x) => x.id === look) ?? LOOKS[0];

  const left = free ? 'Pro includes 3 promotions a month.' : step === 2 ? '1 promotion left this month.' : '2 promotions left this month.';
  const sentMsg = step === 1 ? `Sent to ${l.by}. Most creators answer within a day. We’ll tell you when it’s live.` : `${l.by} approved. Live for ${LEN[len]} to ${AUD[aud].toLowerCase()}.`;
  const cta = step === 0 ? `Ask ${l.by} to approve` : step === 1 ? `Waiting for ${l.by} ›` : 'Promoted ✓';

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={barH}>
        <Rise>
          <HubTitle eyebrow="Seller hub" title="Promote a look" body={`Show a look that wears your piece to more shoppers. The creator approves it first, and still earns their ${CREATOR_SHARE_OF_FEE * 100}% on every sale it makes.`} />
          {free ? <ProLocked message="Promoted looks are part of Pro. 3 a month are included." /> : null}
          <View style={{ paddingHorizontal: 16 }}>
            <Label color={color.sub}>Look</Label>
            <View accessibilityRole="radiogroup" accessibilityLabel="Look" style={{ marginTop: 4 }}>
              {LOOKS.map((x) => (
                <RadioLookRow
                  key={x.id}
                  title={x.by}
                  detail={x.meta}
                  tone={x.tone}
                  selected={look === x.id}
                  onPress={() => {
                    setLook(x.id);
                    setStep(0);
                  }}
                />
              ))}
            </View>
          </View>
          <View style={{ paddingTop: 18, paddingHorizontal: 16, gap: 8 }}>
            <Label color={color.sub}>Show it to</Label>
            <OptionPills
              accessibilityLabel="Audience"
              options={AUD}
              value={aud}
              onChange={(i) => {
                setAud(i);
                setStep(0);
              }}
            />
            <Label color={color.sub} style={{ marginTop: 10 }}>
              For
            </Label>
            <OptionPills
              accessibilityLabel="Length"
              options={LEN}
              value={len}
              onChange={(i) => {
                setLen(i);
                setStep(0);
              }}
            />
          </View>
          <StatusNote style={{ marginTop: 18 }}>
            In the feed it’s labeled{' '}
            <Text size={13} weight={500}>
              Promoted · Lune Atelier
            </Text>
            . {left}
          </StatusNote>
          {step > 0 ? (
            <StatusNote tone="success" style={{ marginTop: 12 }}>
              {sentMsg}
            </StatusNote>
          ) : null}
        </Rise>
      </ScreenScroll>
      <CtaBar>
        {free ? (
          <CtaButton tone="oxblood" title={`Unlock with Pro · ${PRO_TRIAL_DAYS} days free`} href="/ProPlans" />
        ) : (
          <CtaButton title={cta} onPress={() => setStep((s) => Math.min(2, s + 1))} />
        )}
      </CtaBar>
    </Screen>
  );
}
