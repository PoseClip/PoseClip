import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Button, Press, Row, Sheet, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD, PRO_MONTHLY_CENTS, PRO_YEARLY_CENTS } from '@/lib/rules/fees';
import { mailTo } from '@/components/help';
import { InvoiceRow, KVRow, ProBadge, ProTitle, FEE_LABEL, OutlineButton } from '@/components/pro';

/**
 * Plan & billing (design/ProBilling.dc.html).
 * Pro plan card with status (Active · Paused · Ends Dec 16), Compare plans (/ProPlans),
 * last month's value, payment method (/Wallet), billing cycle with "Switch to yearly",
 * receipts, and Cancel Pro → the "Before you go" sheet (pause 1–3 months, or click to cancel).
 * Search params: ?billing=Active|Payment failed (design prop `billing`, default Active): Payment failed
 * shows the past-due banner → /ProPaymentFailed. ?state=loading|empty|error previews the receipts list.
 */

const UNTIL: Record<number, string> = { 1: 'Jan 16', 2: 'Feb 16', 3: 'Mar 16' };
const PRO = formatUSD(PRO_MONTHLY_CENTS);
const PRO_YEAR = formatUSD(PRO_YEARLY_CENTS);
const RECEIPTS = [
  { d: 'Nov 16', n: 'Seller Hub Pro', a: PRO },
  { d: 'Oct 16', n: 'Seller Hub Pro', a: PRO },
  { d: 'Sep 16', n: 'Free trial started', a: formatUSD(0, { cents: true }) },
];
type Status = 'active' | 'paused' | 'canceled';
type ListState = 'loading' | 'ready' | 'empty' | 'error';

export default function ProBillingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ billing?: string; state?: string }>();
  const pastDue = (params.billing ?? 'Active') === 'Payment failed';
  const [status, setStatus] = useState<Status>('active');
  const [sheet, setSheet] = useState(false);
  const [months, setMonths] = useState(1);
  const [yearly, setYearly] = useState(false);
  const [list, setList] = useState<ListState>('loading');

  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      const s = params.state;
      setList(s === 'empty' ? 'empty' : s === 'error' && attempt === 0 ? 'error' : s === 'loading' ? 'loading' : 'ready');
    }, 600);
    return () => clearTimeout(t);
  }, [params.state, attempt]);
  const retry = () => {
    setList('loading');
    setAttempt((a) => a + 1);
  };

  const L = {
    active: { label: 'Active', bg: '#EAF4EE', fg: color.success, line: yearly ? `Switches to yearly on Dec 16: ${PRO_YEAR} for the year. We’ll remind you 30 days before each yearly renewal.` : `Renews Dec 16 for ${PRO}.` },
    paused: { label: 'Paused', bg: color.surface, fg: color.body, line: `Paused until ${UNTIL[months]}. No charges until then.` },
    canceled: { label: 'Ends Dec 16', bg: '#FBEDE8', fg: color.oxblood, line: 'Canceled. You keep Pro until Dec 16, then move to Free, and you won’t be charged again. We’ve emailed you a confirmation.' },
  }[status];

  return (
    <Screen>
      <ScreenScroll>
        <Header backHref="/Settings" />
        <Rise>
          <ProTitle eyebrow="Settings" title="Plan & billing" />
          {pastDue ? (
            <Press
              accessibilityRole="link"
              accessibilityLabel="Your Dec 16 payment didn’t go through. Pro stays on until Dec 23. Fix it"
              onPress={() => router.push('/ProPaymentFailed')}
              style={{ marginHorizontal: 16, marginBottom: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: '#FBEDE8', flexDirection: 'row', alignItems: 'center', gap: 10 }}
            >
              <Text size={14} lineHeight={1.4} color="#6E1F19" style={{ flex: 1 }}>
                Your Dec 16 payment didn’t go through. Pro stays on until Dec 23.
              </Text>
              <Label letterSpacing={1.2} color="#6E1F19">
                Fix it ›
              </Label>
            </Press>
          ) : null}
          <View style={{ marginHorizontal: 16, padding: 16, borderRadius: 18, borderWidth: 1, borderColor: color.ink, gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text size={18}>Seller Hub Pro</Text>
              <ProBadge />
              <View accessibilityLiveRegion="polite" style={{ marginLeft: 'auto', height: 22, paddingHorizontal: 9, borderRadius: 11, justifyContent: 'center', backgroundColor: L.bg }}>
                <Text size={11} color={L.fg}>
                  {L.label}
                </Text>
              </View>
            </View>
            <Text size={14} lineHeight={1.45} color={color.body}>
              {L.line}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
              <View style={{ flex: 1 }}>
                <Button title="Compare plans" variant="outline" size="s" href="/ProPlans" style={{ paddingHorizontal: 8 }} />
              </View>
              {status !== 'active' ? (
                <View style={{ flex: 1 }}>
                  <Button title={status === 'paused' ? 'Resume now' : 'Keep Pro'} size="s" onPress={() => setStatus('active')} />
                </View>
              ) : null}
            </View>
          </View>
          <View accessibilityLabel="Pro last month" style={{ marginTop: 14, marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: '#EAF4EE' }}>
            <Text size={14} lineHeight={1.45} color="#1F5A38">
              <Text size={14} weight={500} color="#1F5A38">
                Pro in November:
              </Text>
              {` look and angle analytics, your magazine storefront, a featured drop and 3 promoted looks for ${PRO}.`}
            </Text>
          </View>
          <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <Row title="Payment method" value="Visa •• 4821" href="/Wallet" />
            <View style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}>
              <View style={{ flexShrink: 1 }}>
                <Text size={15}>Billing</Text>
                <Text size={12} color={color.sub}>
                  {yearly ? `Yearly · ${PRO_YEAR} from Dec 16` : `Monthly · ${PRO}`}
                </Text>
              </View>
              {!yearly && status === 'active' ? (
                <Press onPress={() => setYearly(true)} style={{ height: 34, paddingHorizontal: 12, borderRadius: 17, borderWidth: 1, borderColor: color.ink, justifyContent: 'center' }}>
                  <Text size={12}>Switch to yearly · save $50</Text>
                </Press>
              ) : null}
            </View>
            <KVRow k="Receipts go to" v="ines@luneatelier.pt" vColor={color.sub} />
            <Text size={12} color={color.sub} style={{ marginTop: 10 }}>
              Receipts come from receipts@poseclip.com. Billing questions:{' '}
              <Text size={12} color={color.sub} accessibilityRole="link" onPress={() => mailTo('billing@poseclip.com')} style={{ textDecorationLine: 'underline' }}>
                billing@poseclip.com
              </Text>
              .
            </Text>
          </View>
          <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Label color={color.sub} accessibilityRole="header">
              Receipts
            </Label>
            {list === 'loading' ? (
              <View style={{ gap: 12, marginTop: 12 }}>
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} height={40} />
                ))}
              </View>
            ) : list === 'error' ? (
              <ErrorState what="your receipts" onRetry={retry} style={{ paddingVertical: 24 }} />
            ) : list === 'empty' ? (
              <EmptyState title="No receipts yet" body="Receipts show up here after your first Pro charge." style={{ paddingVertical: 24 }} />
            ) : (
              RECEIPTS.map((r) => <InvoiceRow key={r.d} date={r.d} note={r.n} amount={r.a} />)
            )}
          </View>
          {status === 'active' ? (
            <Press accessibilityRole="button" onPress={() => setSheet(true)} style={{ marginVertical: 20, marginHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' }}>
              <Text size={15} color={color.oxblood}>
                Cancel Pro
              </Text>
            </Press>
          ) : (
            <View style={{ height: 20 }} />
          )}
        </Rise>
      </ScreenScroll>

      <Sheet inline visible={sheet} onClose={() => setSheet(false)} title="Pause instead" handle={false} style={{ paddingTop: 22, paddingHorizontal: 20 }}>
        <View style={{ gap: 12 }}>
          <Label color={color.sub}>Before you go</Label>
          <Display size={28} lineHeight={1.1} accessibilityRole="header">
            Take a break instead?
          </Display>
          <Text size={14} lineHeight={1.5} color={color.body}>
            {`Pause Pro and pay nothing. Your magazine storefront, analytics history and booked drops stay saved. The ${FEE_LABEL} fee on sales doesn’t change.`}
          </Text>
          <Text size={13} lineHeight={1.5} color={color.sub}>
            If you cancel, Pro stays on until Dec 16. Then your storefront switches to classic (saved for 12 months), and analytics and promoted looks stop. Your Dec 19 featured drop still runs.
          </Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Pause length" style={{ flexDirection: 'row', gap: 8 }}>
            {[1, 2, 3].map((m) => {
              const on = months === m;
              return (
                <Press
                  key={m}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on, checked: on }}
                  onPress={() => setMonths(m)}
                  style={{ flex: 1, height: 44, borderRadius: 22, borderWidth: 1, borderColor: on ? color.ink : color.lineStrong, backgroundColor: on ? color.ink : color.paper, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Text size={13} color={on ? color.paper : color.ink}>
                    {`${m} ${m === 1 ? 'month' : 'months'}`}
                  </Text>
                </Press>
              );
            })}
          </View>
          <Button
            title={`Pause until ${UNTIL[months]}`}
            style={{ height: 54, borderRadius: 27 }}
            onPress={() => {
              setStatus('paused');
              setSheet(false);
            }}
          />
          <OutlineButton
            title="Click to cancel"
            tint={color.oxblood}
            onPress={() => {
              setStatus('canceled');
              setSheet(false);
            }}
          />
        </View>
      </Sheet>
    </Screen>
  );
}
