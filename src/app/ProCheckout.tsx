import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import { Screen, ScreenScroll, Header, BottomBar, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Display, Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { OptionRow } from '@/components/orders';
import { formatUSD } from '@/lib/rules/fees';
import { session } from '@/state/session';
import { Cycle, FEE_LABEL, FOUNDING_FEE_LINE, FOUNDING_WAIVER_DAYS, KVRow, PlanToggle, POSECLIP_FEE_LABEL, ProTitle, addDays, addMonths, formatDay, proCheckoutUrl, proPer, proPrice, trialEnds } from '@/components/pro';

/**
 * Start Pro (design/ProCheckout.dc.html).
 * Billing toggle, summary ($0 today, trial or founding end date, then price, our fee),
 * promo/founding code (codes containing "FOUND" apply the founding offer), the auto-renewal
 * agreement checkbox, payment method, and the CTA. Pro is never bought through the App Store:
 * the CTA opens the secure Stripe page on poseclip.com (EXPO_PUBLIC_WEB_BASE_URL) in the in-app
 * browser; when the person comes back, the "Welcome to Pro" panel shows what unlocked
 * (/ProAnalytics, /ProStorefront, /ProFeatureDrop, /ProPromote, /ProBilling) and Back to Seller hub (/Sellers).
 * Search params: ?cycle=monthly|yearly (default monthly), ?code= (prefill), ?returned=1 (the web
 * checkout's return link: opens straight on the Welcome to Pro panel).
 */

const FOUNDING_MONTHS = 6;
const PAYS = [
  ['visa', 'Visa •• 4821'],
  ['new', 'Add a card'],
  ['apple', 'Apple Pay on poseclip.com'],
] as const;
type Pay = (typeof PAYS)[number][0];

const UNLOCKS = [
  ['Which looks and angles sell', '/ProAnalytics'],
  ['Magazine storefront', '/ProStorefront'],
  ['Feature a drop', '/ProFeatureDrop'],
  ['Promote a look', '/ProPromote'],
  ['Plan & billing', '/ProBilling'],
] as const;

export default function ProCheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ cycle?: string; code?: string; returned?: string }>();
  const [cycle, setCycle] = useState<Cycle>(params.cycle === 'yearly' ? 'yearly' : 'monthly');
  const [code, setCode] = useState(params.code ?? '');
  const [tried, setTried] = useState(false);
  const [applied, setApplied] = useState(false);
  const [pay, setPay] = useState<Pay>('visa');
  const [agree, setAgree] = useState(false);
  const [needAgree, setNeedAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(params.returned === '1');

  const today = new Date();
  const until = formatDay(applied ? addMonths(today, FOUNDING_MONTHS) : trialEnds(today));
  const price = proPrice(cycle);
  const per = proPer(cycle);

  const lines = [
    { k: 'Due today', v: formatUSD(0, { cents: true }), c: color.ink },
    { k: applied ? 'Founding brand, free until' : 'Free trial until', v: until, c: applied ? color.success : color.ink },
    { k: 'Then', v: `${price} ${per} + tax`, c: color.ink },
    { k: 'Our fee from today', v: applied ? FOUNDING_FEE_LINE : `${FEE_LABEL}, the same as Free`, c: color.success },
  ];
  const remind = applied ? `We remind you 7 days before ${until}, and you choose then.` : `We remind you on ${formatDay(addDays(trialEnds(today), -3), false)}, 3 days before your first ${price} charge.`;
  const codeMsg = !tried ? '' : applied ? `Founding brand: ${FOUNDING_MONTHS} months of Pro free, and POSECLIP’s ${POSECLIP_FEE_LABEL} share waived for your first ${FOUNDING_WAIVER_DAYS} days.` : 'That code didn’t work. Check the email it came in.';

  const start = async () => {
    if (!agree) {
      setNeedAgree(true);
      return;
    }
    setBusy(true);
    try {
      await WebBrowser.openBrowserAsync(proCheckoutUrl({ cycle, method: pay, code: applied ? code.trim().toUpperCase() : '' }));
      // Back from poseclip.com. The server confirms the Stripe subscription; here we show what unlocked.
      session.set({ plan: 'Pro' });
      setDone(true);
    } catch {
      // The browser could not open; stay on this screen so they can try again.
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen dark={done}>
      <ScreenScroll form bottomBar={108}>
        <Header backHref="/ProPlans" />
        <Rise>
          <ProTitle eyebrow="Seller Hub Pro" title="Start Pro" />
          <PlanToggle value={cycle} onChange={setCycle} />
          <View accessibilityLabel="Summary" style={{ marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            {lines.map((l) => (
              <KVRow key={l.k} k={l.k} v={l.v} vColor={l.c} />
            ))}
          </View>
          <View style={{ paddingTop: 18, paddingHorizontal: 16, paddingBottom: 4 }}>
            <Label color={color.sub} nativeID="codeLabel">
              Promo or founding code
            </Label>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end', marginTop: 2 }}>
              <TextInput
                value={code}
                onChangeText={(t) => {
                  setCode(t.toUpperCase());
                  setTried(false);
                }}
                placeholder="ENTER CODE"
                placeholderTextColor={color.placeholder}
                autoCapitalize="characters"
                autoCorrect={false}
                accessibilityLabel="Promo or founding code"
                accessibilityLabelledBy="codeLabel"
                returnKeyType="done"
                onSubmitEditing={() => {
                  setTried(true);
                  setApplied(/FOUND/i.test(code));
                }}
                style={{ flex: 1, height: 48, borderBottomWidth: 1, borderBottomColor: color.ink, fontSize: 16, fontFamily: font.regular, color: color.ink, padding: 0 }}
              />
              <Button
                title="Apply"
                variant="outline"
                size="s"
                fullWidth={false}
                style={{ paddingHorizontal: 16 }}
                onPress={() => {
                  setTried(true);
                  setApplied(/FOUND/i.test(code));
                }}
              />
            </View>
            <Text size={13} color={applied ? color.success : color.oxblood} accessibilityRole="text" accessibilityLiveRegion="polite" style={{ minHeight: 20, marginTop: 6 }}>
              {codeMsg}
            </Text>
          </View>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Press
              accessibilityRole="checkbox"
              accessibilityState={{ checked: agree }}
              pressScale={1}
              onPress={() => {
                setAgree(!agree);
                setNeedAgree(false);
              }}
              style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: needAgree ? color.oxblood : color.lineStrong, backgroundColor: color.paper }}
            >
              <View style={{ width: 22, height: 22, borderRadius: 6, marginTop: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: agree ? color.ink : 'transparent', borderWidth: agree ? 0 : 1.5, borderColor: color.muted }}>
                {agree ? (
                  <Text size={13} color={color.paper} lineHeight={1}>
                    ✓
                  </Text>
                ) : null}
              </View>
              <Text size={13} lineHeight={1.5} style={{ flex: 1 }}>
                {`I agree that Seller Hub Pro renews automatically at ${price} ${per} plus tax, starting ${until}, until I cancel. I can cancel any time in Plan & billing with one tap. One free trial per business.`}
              </Text>
            </Press>
            {needAgree ? (
              <Text size={13} color={color.oxblood} accessibilityRole="alert" style={{ marginTop: 6 }}>
                Tick the box to agree to automatic renewal, or go back to stay on Free.
              </Text>
            ) : null}
          </View>
          <View style={{ paddingVertical: 4, paddingHorizontal: 16 }}>
            <Label color={color.sub}>Pay with</Label>
            <View accessibilityRole="radiogroup" accessibilityLabel="Payment method" style={{ marginTop: 6 }}>
              {PAYS.map(([id, label]) => (
                <OptionRow key={id} name={label} selected={pay === id} onPress={() => setPay(id)} dot="right" minHeight={52} />
              ))}
            </View>
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginVertical: 14, marginHorizontal: 16 }}>
            {`${remind} You finish on poseclip.com in a secure Stripe page, not through the App Store. Cancel or pause any time in Plan & billing.`}
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        <Button title={applied ? `Claim ${FOUNDING_MONTHS} months free` : 'Continue to secure checkout'} disabled={busy} accessibilityHint="Opens poseclip.com" style={{ height: 54, borderRadius: 27 }} onPress={start} />
      </BottomBar>

      {done ? (
        <View accessibilityViewIsModal accessibilityLabel="Welcome to Pro" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: color.ink, paddingTop: insets.top + 13, paddingHorizontal: 24, paddingBottom: Math.max(insets.bottom, 32) }}>
          <Rise style={{ flex: 1 }}>
            <Label letterSpacing={1.5} color={color.ember}>
              Welcome to Pro
            </Label>
            <Display size={36} color={color.paper} accessibilityRole="header" style={{ marginTop: 8, marginBottom: 6 }}>
              Your Pro tools are on.
            </Display>
            <Text size={14} color={color.stone} style={{ marginBottom: 20 }}>
              {`Pro is on until ${until} at no charge. Here’s what just unlocked:`}
            </Text>
            {UNLOCKS.map(([label, href]) => (
              <Press key={href} accessibilityRole="link" pressScale={1} onPress={() => router.push(href)} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.body }}>
                <Text size={16} color={color.paper}>
                  {label}
                </Text>
                <Text size={16} color={color.paper} accessible={false}>
                  ›
                </Text>
              </Press>
            ))}
          </Rise>
          <Button title="Back to Seller hub" variant="filledLight" style={{ height: 54, borderRadius: 27 }} onPress={() => router.navigate('/Sellers')} />
        </View>
      ) : null}
    </Screen>
  );
}
