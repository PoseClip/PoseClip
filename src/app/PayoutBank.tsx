import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Button, BottomBar } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { authenticateBiometric } from '@/components/security/biometrics';
import { COMPANY, openWeb } from '@/components/help';
import { BANK_CHANGE_HOLD_HOURS, BankRow, maskAccount, type BankAccount } from '@/components/money';

/**
 * PayoutBank (design/PayoutBank.dc.html). Where Friday payouts go.
 * Step 0 "Change bank account" → confirm with Face ID (the phone's own prompt);
 * step 1 "Continue to Stripe" → Stripe Connect opens on poseclip.com in the in-app browser
 * (expo-web-browser); step 2 shows the new account on a 24-hour hold and "Back to Payouts".
 * POSECLIP only ever shows the masked account (bank •• last four); bank details live with Stripe.
 * Back → /Payouts. No search params.
 */

const CURRENT: BankAccount = { bank: 'Chase', last4: '6620', meta: 'Checking · since Sep 2026' };
/** What Stripe hands back after the account is added: masked only. */
const ADDED: BankAccount = { bank: 'Revolut', last4: '2231', meta: 'Business account · added today' };
const NEXT_PAYOUT_CENTS = 255_440;
const STRIPE_CONNECT_URL = `${COMPANY.site}/payouts/bank`;

export default function PayoutBankScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const done = step === 2;

  const go = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (step === 0) {
        const r = await authenticateBiometric('Confirm it’s you to change your bank account');
        // Cancelled or failed: stay put. No Face ID on this phone: the passkey path is on the web page.
        if (r === 'success' || r === 'unavailable' || r === 'fallback') setStep(1);
      } else {
        await openWeb(STRIPE_CONNECT_URL);
        setStep(2);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <Header backHref="/Payouts" />
      <ScreenScroll bottomBar={112}>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Label color={color.sub}>Payouts</Label>
            <Display size={32} accessibilityRole="header" style={{ marginTop: 4 }}>
              Bank account
            </Display>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
              Where your Friday payouts go.
            </Text>
          </View>
          <BankRow
            style={{ marginHorizontal: 16, marginBottom: done ? 14 : 0 }}
            account={done ? ADDED : CURRENT}
            status={done ? { label: `On hold ${BANK_CHANGE_HOLD_HOURS} h`, tone: 'hold' } : { label: 'Verified', tone: 'ok' }}
          />
          {done ? (
            <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, marginBottom: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: '#EAF4EE' }}>
              <Text size={14} lineHeight={1.5} color="#1F5A38">
                {`New account added. Friday’s payout of ${formatUSD(NEXT_PAYOUT_CENTS)} goes to ${maskAccount(ADDED.bank, ADDED.last4)} once the ${BANK_CHANGE_HOLD_HOURS}-hour hold ends. We emailed you in case this wasn’t you.`}
              </Text>
            </View>
          ) : null}
          <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Label color={color.sub}>How changing it works</Label>
            <View style={{ marginTop: 8, gap: 0 }}>
              {[
                'Confirm it’s you with Face ID or your passkey.',
                'Stripe, our payment provider, opens a secure page to add the new account.',
                `For your safety, payouts pause for ${BANK_CHANGE_HOLD_HOURS} hours after a change, and we email you about it.`,
              ].map((t, i) => (
                <View key={t} style={{ flexDirection: 'row' }}>
                  <Text size={14} lineHeight={1.6} color={color.body} style={{ width: 18 }}>
                    {`${i + 1}.`}
                  </Text>
                  <Text size={14} lineHeight={1.6} color={color.body} style={{ flex: 1 }}>
                    {t}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ margin: 16 }}>
            POSECLIP never sees or stores your full account number. Bank details live with Stripe.
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {done ? (
          <Button title="Back to Payouts" variant="outline" onPress={() => router.navigate('/Payouts')} />
        ) : (
          <Button title={step === 0 ? 'Change bank account' : 'Continue to Stripe'} onPress={go} disabled={busy} style={{ height: 54, borderRadius: 27 }} accessibilityState={{ busy }} />
        )}
      </BottomBar>
    </Screen>
  );
}
