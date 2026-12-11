import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, BottomBar, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { RangeSlider } from '@/components/shop';
import { formatUSD } from '@/lib/rules/fees';
import {
  CARD_PROCESSING_LABEL,
  CREATOR_FEE_LABEL,
  CompareHead,
  CompareRow,
  Cycle,
  FEE_LABEL,
  POSECLIP_FEE_LABEL,
  PlanCard,
  PlanToggle,
  PRO_YEARLY_PER_MONTH_CENTS,
  ProTitle,
  TRIAL_DAYS,
  proMonthlyCost,
  proPer,
  proPrice,
  takeHome,
} from '@/components/pro';

/**
 * Seller plans (design/ProPlans.dc.html).
 * Free vs Seller Hub Pro: founding-brands banner (→ /ProFounding), Monthly/Yearly toggle,
 * two plan radio cards, a take-home estimator (monthly sales slider), the comparison table
 * and the fixed CTA: Pro → "Start 14-day free trial" (/ProCheckout with the cycle), Free → "Stay on Free" (/Sellers).
 * Prices, rates and the trial length come from the PRO_* / fee constants in @/lib/rules/fees.
 * Search params: ?cycle=monthly|yearly (default monthly), ?plan=free|pro (default pro).
 */

const ROWS: [string, string, string][] = [
  ['Seller Hub fee per sale', FEE_LABEL, FEE_LABEL],
  ['Of that, to the creator whose look sold it', CREATOR_FEE_LABEL, CREATOR_FEE_LABEL],
  ['Card processing, on top', CARD_PROCESSING_LABEL, CARD_PROCESSING_LABEL],
  ['Sell from tagged looks', '✓', '✓'],
  ['Classic storefront', '✓', '✓'],
  ['Your numbers: sales, tags, views', '✓', '✓'],
  ['Which looks and angles sell', '—', '✓'],
  ['Magazine storefront', '—', '✓'],
  ['Featured drop on the calendar', '—', '1 a month'],
  ['Promoted looks', '—', '3 a month'],
  ['Size-Run demand by size', '—', '✓'],
  ['Runway Week applications', 'Standard review', 'Priority review'],
];

export default function ProPlansScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ cycle?: string; plan?: string }>();
  const [plan, setPlan] = useState<'free' | 'pro'>(params.plan === 'free' ? 'free' : 'pro');
  const [cycle, setCycle] = useState<Cycle>(params.cycle === 'yearly' ? 'yearly' : 'monthly');
  const [sales, setSales] = useState(12500);
  const pro = plan === 'pro';
  const yearly = cycle === 'yearly';
  const est = takeHome(sales * 100, pro, cycle);
  const monthly = formatUSD(proMonthlyCost(cycle));

  const plans = [
    { id: 'free' as const, name: 'Free seller', price: formatUSD(0), per: 'forever', blurb: `Sell from every look you’re tagged in. ${FEE_LABEL} Seller Hub fee, your basic numbers and a classic storefront.` },
    {
      id: 'pro' as const,
      name: 'Seller Hub Pro',
      price: proPrice(cycle),
      per: yearly ? `/ year (${formatUSD(PRO_YEARLY_PER_MONTH_CENTS)} a month)` : '/ month',
      blurb: `The same ${FEE_LABEL} fee, plus storefront tools, Size-Run demand analytics, priority for Runway Week, a featured drop and 3 promoted looks a month.`,
    },
  ];

  return (
    <Screen>
      <ScreenScroll bottomBar={124}>
        <Header backHref="/Sellers" />
        <Rise>
          <ProTitle eyebrow="Seller Hub" title="Choose your plan" body="Selling from looks is free. Pro is for brands that want to know what sells and get seen by more shoppers." />
          <Press
            accessibilityRole="link"
            accessibilityLabel="Founding brands. Got an invite? Pro is free for your first months."
            onPress={() => router.push('/ProFounding')}
            style={{ marginHorizontal: 16, marginBottom: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <View style={{ flex: 1, gap: 2 }}>
              <Label color={color.ember}>Founding brands</Label>
              <Text size={15} color={color.paper}>
                Got an invite? Pro is free for your first months.
              </Text>
            </View>
            <Text size={15} color={color.paper} accessible={false}>
              ›
            </Text>
          </Press>
          <PlanToggle value={cycle} onChange={setCycle} />
          <View accessibilityRole="radiogroup" accessibilityLabel="Plan" style={{ gap: 10, paddingHorizontal: 16 }}>
            {plans.map((p) => (
              <PlanCard key={p.id} name={p.name} price={p.price} per={p.per} blurb={p.blurb} pro={p.id === 'pro'} selected={plan === p.id} onPress={() => setPlan(p.id)} />
            ))}
          </View>
          <View accessibilityLabel="What you take home" style={{ margin: 16, padding: 16, borderRadius: 16, backgroundColor: color.surface }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Label color={color.sub}>Your monthly sales</Label>
              <Text size={20}>{formatUSD(sales * 100)}</Text>
            </View>
            <RangeSlider min={0} max={20000} step={250} value={sales} onChange={setSales} accessibilityLabel="Monthly sales" accessibilityValueText={formatUSD(sales * 100)} style={{ marginVertical: -2 }} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{ flex: 1, padding: 10, borderRadius: 10, backgroundColor: color.paper }}>
                <Text size={13} color={color.sub}>
                  Seller Hub fee · {FEE_LABEL}
                </Text>
                <Text size={17}>{formatUSD(est.feeCents)}</Text>
              </View>
              <View style={{ flex: 1, padding: 10, borderRadius: 10, backgroundColor: color.paper }}>
                <Text size={13} color={color.sub}>
                  {pro ? 'You get · after card fees and Pro' : 'You get · after card fees'}
                </Text>
                <Text size={17}>{formatUSD(est.netCents)}</Text>
              </View>
            </View>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 10 }} accessibilityLiveRegion="polite">
              {pro
                ? `Pro is ${monthly} a month for storefront tools, Size-Run demand analytics, Runway Week priority, a featured drop and 3 promoted looks. The fee on sales doesn’t change.`
                : 'Free has no monthly cost. Pro adds analytics, a magazine storefront, a featured drop and 3 promoted looks.'}
            </Text>
          </View>
          <View accessibilityLabel="Compare plans" style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
            <CompareHead />
            {ROWS.map(([label, free, p]) => (
              <CompareRow key={label} label={label} free={free} pro={p} />
            ))}
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 12 }}>
              {`The ${FEE_LABEL} Seller Hub fee is the same on both plans. Card processing (about ${CARD_PROCESSING_LABEL} per order) is charged on top. When a creator’s look made the sale, ${CREATOR_FEE_LABEL} goes to them and ${POSECLIP_FEE_LABEL} to POSECLIP; when no creator drove it, POSECLIP keeps the ${FEE_LABEL}. One free trial per business. Prices in USD plus any tax.`}
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16, gap: 6 }}>
        {pro ? (
          <Button title={`Start ${TRIAL_DAYS}-day free trial`} size="l" style={{ height: 54, borderRadius: 27 }} onPress={() => router.push(`/ProCheckout?cycle=${cycle}`)} />
        ) : (
          <Button title="Stay on Free" variant="outline" href="/Sellers" />
        )}
        <Text size={12} color={color.sub} align="center">
          {pro ? `${formatUSD(0)} today, then ${proPrice(cycle)} ${proPer(cycle)}. Reminder 3 days before.` : 'You can switch to Pro any time.'}
        </Text>
      </BottomBar>
    </Screen>
  );
}
