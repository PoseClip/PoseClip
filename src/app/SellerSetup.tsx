import React, { useState } from 'react';
import { View } from 'react-native';
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Header, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { canSell, AgeBand } from '@/lib/rules/account';
import { useSession } from '@/state/session';
import { InlineLink, mailTo } from '@/components/help';
import { SetupStep, StepList, keepOnSale, sellerFees } from '@/components/seller';

/**
 * Sell on POSECLIP (design/SellerSetup.dc.html).
 * Four setup steps plus the Shopify alternative; "Edit" and "Set up payouts" mark the
 * step done in place, "Verify now" → /Verified, "Add a piece" → /AddPiece,
 * "Connect Shopify" → /ShopifyImport. Once payouts are set up, "Go to my seller hub"
 * → /CoachSeller. The "What you keep" box is computed from src/lib/rules/fees.ts.
 *
 * Selling is 18+: when canSell(ageBand) is false the screen is replaced by /AdultOnly.
 *
 * Search params (previews):
 *   age = '18+' (default: the session's age band) | '16-17' → shows the AdultOnly gate
 */
const STEPS: SetupStep[] = [
  { title: 'Shop details', body: 'Lune Atelier · Lisbon · Shoes', cta: 'Edit' },
  { title: 'Get paid', body: 'Connect your bank with Stripe so sales land in your account. Takes about 5 minutes.', cta: 'Set up payouts' },
  { title: 'Verify your ID', body: 'A quick ID and selfie check earns the verified badge shoppers look for.', cta: 'Verify now', href: '/Verified' },
  { title: 'Add your first piece', body: 'Photos, sizes, price and stock. Mark it Coming soon to build a waitlist.', cta: 'Add a piece', href: '/AddPiece' },
  { title: 'Or import from Shopify', body: 'Bring your whole catalog over with stock kept in sync.', cta: 'Connect Shopify', href: '/ShopifyImport' },
];

export default function SellerSetupScreen() {
  const router = useRouter();
  const sessionBand = useSession((s) => s.ageBand);
  const { age } = useLocalSearchParams<{ age?: string }>();
  const band: AgeBand = age === '16-17' || age === 'under16' || age === '18+' ? age : sessionBand;
  const [done, setDone] = useState([true, false, false, false]);

  if (!canSell(band)) return <Redirect href="/AdultOnly" />;

  const doneCount = done.filter(Boolean).length;
  const ready = done[1];
  const { sale, keep } = keepOnSale(100_00);

  return (
    <Screen>
      <ScreenScroll>
        <Header backHref={router.canGoBack() ? undefined : '/Settings'} />
        <Rise>
          <ScreenTitle
            title="Sell on POSECLIP"
            right={
              <Label color={color.sub} accessibilityLiveRegion="polite">
                {`${doneCount} of 4 done`}
              </Label>
            }
          />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 6 }}>
            Open your storefront in about 10 minutes. Shoppers can buy straight from any look your pieces are tagged in. Selling is for account holders 18 or older (
            <InlineLink color={color.body} size={14} onPress={() => router.push('/AdultOnly')}>
              under 18?
            </InlineLink>
            ).
          </Text>
          <StepList
            steps={STEPS}
            done={done}
            onComplete={(i) =>
              setDone((prev) => {
                const n = [...prev];
                n[i] = true;
                return n;
              })
            }
          />
          <View accessibilityLabel="Fees" style={{ marginTop: 18, marginHorizontal: 16, marginBottom: 28, borderWidth: 1, borderColor: color.ink }}>
            <Label letterSpacing={1.5} style={{ paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: color.ink }} accessibilityRole="header">
              What you keep
            </Label>
            <Text size={13} lineHeight={1.6} color={color.body} style={{ padding: 12 }}>
              {`On a ${sale} sale, you keep `}
              <Text size={13} lineHeight={1.6} weight={500} color={color.ink}>
                {keep}
              </Text>
              {'. The '}
              <InlineLink color={color.body} size={13} onPress={() => router.push('/CreatorCommission')}>
                {`${sellerFees.hubFee} Seller Hub fee`}
              </InlineLink>
              {` plus card processing (${sellerFees.cardProcessing}) comes out; when a creator’s look made the sale, half of the ${sellerFees.hubFee} goes to them, and when a shopper found it by search, POSECLIP keeps all ${sellerFees.hubFee}. The rest goes to your bank every Friday. No monthly fee. `}
              <InlineLink color={color.body} size={13} onPress={() => router.push('/ProPlans')}>
                Seller Hub Pro
              </InlineLink>
              {` adds storefront tools, Size-Run demand analytics and Runway Week priority for ${sellerFees.proMonthly} a month. For your first ${sellerFees.newSellerDays} days, ${sellerFees.holdRate} of each payout is held for ${sellerFees.holdDays} days to cover returns and chargebacks. If you pass 200 sales and $5,000 in a year, US law asks us to verify your business details. Tell us if you sell as a business or as a private person: listings show it, and business sellers must give EU and UK buyers 14 days to withdraw. Sellers in Canada, the UK and the EU also give their tax ID, birth date and address, which we report to their tax authority each year. Seller help: `}
              <InlineLink color={color.body} size={13} onPress={() => mailTo('sellers@poseclip.com')}>
                sellers@poseclip.com
              </InlineLink>
              .
            </Text>
          </View>
          {ready ? (
            <View style={{ paddingHorizontal: 16, paddingBottom: 28 }}>
              <Button title="Go to my seller hub" href="/CoachSeller" style={{ height: 54, borderRadius: 27 }} />
            </View>
          ) : null}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
