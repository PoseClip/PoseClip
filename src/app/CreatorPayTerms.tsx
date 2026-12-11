import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { COLLAB_CREATOR_SHARE, CREATOR_SHARE_OF_FEE, SELLER_HUB_FEE, creatorShareForReturnRate, formatUSD } from '@/lib/rules/fees';
import { ATTRIBUTION_DAYS } from '@/lib/rules/account';
import { COMPANY, InlineLink, mailTo } from '@/components/help';
import {
  COLLAB_PAY_HOURS,
  FORM_1099_NEC_CENTS,
  INSTANT_TRANSFER_MIN_CENTS,
  INSTANT_TRANSFER_RATE,
  ProgressBar,
  RETURN_WINDOW_MAX_DAYS,
  RETURN_WINDOW_MIN_DAYS,
  TOP_CREATOR_MAX_RETURN_RATE,
  TOP_CREATOR_SALES_CENTS,
  TOP_CREATOR_WINDOW_DAYS,
  TermRow,
  pct,
} from '@/components/money';

/**
 * CreatorPayTerms (design/CreatorPayTerms.dc.html) · "How you get paid".
 * Every number that decides what a creator earns and when. Back → /CreatorEarnings;
 * "Terms & conditions" → /Terms; support@poseclip.com opens the mail app.
 *
 * Search params: `tier=Standard|Top creator` (design prop `tier`, default "Standard"),
 * e.g. /CreatorPayTerms?tier=Top%20creator. Standard shows progress toward Top creator.
 */

const SUPPORT = 'support@poseclip.com';
/** Sample: sales this creator drove over the last 90 days. */
const DROVE_CENTS = 318_000;

const sections = () => {
  // Collab share at the Top creator return-rate bar: the floor every creator is guaranteed.
  const collab = creatorShareForReturnRate(TOP_CREATOR_MAX_RETURN_RATE);
  return {
    earn: [
      ['Commission on Seller Hub sales', `${pct(CREATOR_SHARE_OF_FEE)} of each sale your look made. It comes out of the ${pct(SELLER_HUB_FEE)} Seller Hub fee, not the shopper’s price.`],
      ['Counts when', `A shopper buys within ${ATTRIBUTION_DAYS} days of viewing your look (last look viewed wins).`],
      ['Paid collabs', `${pct(collab)} of the brand’s flat fee. POSECLIP keeps ${pct(1 - collab)}.`],
      ['Brand-paid reviews', `${pct(COLLAB_CREATOR_SHARE)} of what the brand pays. Always labeled.`],
      ['Gifts', 'Yours to keep, no obligation to post.'],
    ],
    when: [
      ['Pending window', `Until the order’s return window closes, usually ${RETURN_WINDOW_MIN_DAYS} to ${RETURN_WINDOW_MAX_DAYS} days after delivery.`],
      ['Payout', 'Per order, the day its return window closes. To your bank the next business day, free.'],
      ['Collab fees', `Within ${COLLAB_PAY_HOURS} hours of your post going live.`],
      ['Minimum', 'None. Every released order is paid.'],
      ['Returns', 'Settled before release, so nothing is taken back after you’re paid.'],
      ['Taxes', `Form W-9 or W-8BEN before your first payout. Form 1099-NEC if we pay you ${formatUSD(FORM_1099_NEC_CENTS)}+ in a year.`],
    ],
    top: [
      ['Unlock', `${formatUSD(TOP_CREATOR_SALES_CENTS)}+ in sales you drove in the last ${TOP_CREATOR_WINDOW_DAYS} days, under ${pct(TOP_CREATOR_MAX_RETURN_RATE)} returned, no policy strikes, tax info on file.`],
      ['You get', 'Free instant transfers to your debit card and first look at paid collabs.'],
      ['Instant transfer', `Released money to your debit card in minutes. ${pct(INSTANT_TRANSFER_RATE)} for Standard (${INSTANT_TRANSFER_MIN_CENTS}¢ minimum), free for Top creators.`],
      ['Keeping it', 'Checked on the 1st of each month. Two months in a row under the bar ends free instant transfers.'],
    ],
  } satisfies Record<string, [string, string][]>;
};

function Group({ title, rows, first }: { title: string; rows: [string, string][]; first?: boolean }) {
  return (
    <View style={{ paddingTop: first ? 0 : 18, paddingHorizontal: 16 }}>
      <Label color={color.sub} accessibilityRole="header">
        {title}
      </Label>
      {rows.map(([k, v]) => (
        <TermRow key={k} k={k} v={v} />
      ))}
    </View>
  );
}

export default function CreatorPayTermsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tier?: string }>();
  const top = (params.tier ?? 'Standard') === 'Top creator';
  const s = sections();
  const fg = top ? color.paper : color.ink;
  const progress = DROVE_CENTS / TOP_CREATOR_SALES_CENTS;

  return (
    <Screen>
      <Header backHref="/CreatorEarnings" />
      <ScreenScroll>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Label color={color.sub}>Creator</Label>
            <Display size={32} accessibilityRole="header" style={{ marginTop: 4 }}>
              How you get paid
            </Display>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
              Every number that decides what you earn and when, in one place.
            </Text>
          </View>
          <View style={{ marginHorizontal: 16, marginBottom: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: top ? color.ink : color.surface }}>
            <Label color={fg} style={{ opacity: 0.8 }}>
              Your payout plan
            </Label>
            <Text size={20} color={fg} style={{ marginTop: 2 }}>
              {top ? 'Top creator · paid per order, instant free' : 'Paid per order'}
            </Text>
            <Text size={13} lineHeight={1.45} color={fg} style={{ marginTop: 4, opacity: 0.9 }}>
              {top
                ? 'Each order pays the day its return window closes, straight to your debit card for free. Reviewed on the 1st of each month.'
                : `Each order pays the day its return window closes. Drive ${formatUSD(TOP_CREATOR_SALES_CENTS)} in sales over ${TOP_CREATOR_WINDOW_DAYS} days for free instant transfers.`}
            </Text>
            {top ? null : (
              <View style={{ marginTop: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Text size={12}>{`Sales you drove, last ${TOP_CREATOR_WINDOW_DAYS} days`}</Text>
                  <Text size={12}>{`${formatUSD(DROVE_CENTS)} of ${formatUSD(TOP_CREATOR_SALES_CENTS)}`}</Text>
                </View>
                <ProgressBar value={progress} height={6} fill={color.oxblood} track={color.lineStrong} accessibilityLabel="Progress to Top creator" style={{ marginTop: 6 }} />
              </View>
            )}
          </View>
          <Group first title="What you earn" rows={s.earn} />
          <Group title="When you’re paid" rows={s.when} />
          <Group title="Top creator" rows={s.top} />
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 24 }}>
            {'Full terms are in '}
            <InlineLink size={12} color={color.sub} onPress={() => router.push('/Terms')}>
              {'Terms & conditions'}
            </InlineLink>
            {'. Questions: '}
            <InlineLink size={12} color={color.sub} onPress={() => mailTo(SUPPORT)}>
              {SUPPORT}
            </InlineLink>
            {`. Payments come from ${COMPANY.name}, ${COMPANY.parent} · ${COMPANY.street}, ${COMPANY.city} · ${COMPANY.phoneDisplay}.`}
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
