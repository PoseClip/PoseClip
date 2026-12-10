import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { Avatar, BottomBar, Button, Chip, ChipRow, EmptyState, ErrorState, Header, Icon, Press, Screen, ScreenScroll } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import {
  HUB_DATA,
  HubLinkCard,
  HubRowSkeleton,
  HubSectionHead,
  KpiGrid,
  OrderToShipRow,
  PERIODS,
  Period,
  RECENT_ORDERS,
  RecentOrderRow,
  SalesBars,
  TOP_PIECES,
  ToolChip,
  TopPieceRow,
  sellerFees,
} from '@/components/seller';
import { useListLoad } from '@/components/profile';

/**
 * Seller hub (design/Sellers.dc.html).
 * Shop header (Lune Atelier, plan + payouts links), link cards (Indie labels, Fit Lab,
 * Made to Demand, orders to ship → SellerFulfill, business details → SellerVerify,
 * Free-plan insight → ProInsights), the Pro tools strip, a 7/30/90-day period switch
 * driving KPIs and the "Sales from looks" bars, Top pieces and Recent orders, and a
 * fixed bar with View storefront and + Add a piece.
 *
 * Search params (previews):
 *   period = '7 days' | '30 days' (default) | '90 days'
 *   state  = 'ready' (default) | 'loading' | 'empty' | 'error'
 *
 * The "Free · 20% fee" and "Creator commission · 10%" figures come from src/lib/rules/fees.ts.
 */
const TOOLS: { label: string; href: Href; tone?: 'strong' | 'live'; pro?: boolean }[] = [
  { label: `Creator commission · ${sellerFees.creatorShare}`, href: '/CreatorCommission', tone: 'strong' },
  { label: 'Fit report', href: '/FitReport' },
  { label: 'Size-Run demand · Pro', href: '/ProSizeRun' },
  { label: 'Fit Casting', href: '/FitCasting' },
  { label: 'Sponsored poses', href: '/SponsorPose' },
  { label: 'Featured placements', href: '/Placements' },
  { label: 'Fit widget for your site', href: '/FitPassport' },
  { label: 'Post a collab', href: '/BrandCollabs' },
  { label: 'Shopify import', href: '/ShopifyImport' },
  { label: 'Go live', href: '/GoLive', tone: 'live' },
  { label: 'Last live', href: '/LiveSummary' },
  { label: 'What sells', href: '/ProAnalytics', pro: true },
  { label: 'Storefront style', href: '/ProStorefront' },
  { label: 'Feature a drop', href: '/ProFeatureDrop' },
  { label: 'Promote a look', href: '/ProPromote' },
];

export default function SellersScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ period?: string; state?: string }>();
  const initialPeriod = PERIODS.includes(params.period as Period) ? (params.period as Period) : '30 days';
  const [period, setPeriod] = useState<Period>(initialPeriod);
  const { status: load, retry } = useListLoad(RECENT_ORDERS.length, params.state, 600);

  const d = HUB_DATA[period];
  const loading = load === 'loading';

  return (
    <Screen>
      <ScreenScroll bottomBar={104}>
        <Header
          sidePadding={0}
          style={{ paddingLeft: 4, paddingRight: 8 }}
          backHref={router.canGoBack() ? undefined : '/Help'}
          center="Seller hub"
          right={
            <Press accessibilityLabel="Seller messages" onPress={() => router.push('/Inbox')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="comment" size={20} strokeWidth={1.4} />
            </Press>
          }
        />
        <Rise>
          <View style={{ paddingTop: 2, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View accessible={false}>
              <Avatar initials="LA" size={48} bg={color.sand} fg={color.ink} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text size={22} weight={300} accessibilityRole="header">
                  Lune Atelier
                </Text>
                <Svg width={15} height={15} viewBox="0 0 24 24" accessibilityLabel="Verified" accessibilityRole="image">
                  <Circle cx={12} cy={12} r={10} fill={color.oxblood} />
                  <Path d="M7 12l3 3 7-7" fill="none" stroke={color.paper} strokeWidth={2.6} />
                </Svg>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
                <Text size={12} color={color.sub}>
                  Shoes · Lisbon ·{' '}
                </Text>
                <Press accessibilityRole="link" onPress={() => router.push('/ProPlans')}>
                  <Text size={12} color={color.oxblood} style={{ textDecorationLine: 'underline' }}>
                    {`Free · ${sellerFees.hubFee} fee · Go Pro`}
                  </Text>
                </Press>
                <Text size={12} color={color.sub}>
                  {' · '}
                </Text>
                <Press accessibilityRole="link" onPress={() => router.push('/Payouts')}>
                  <Text size={12} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                    Payouts every Friday
                  </Text>
                </Press>
              </View>
            </View>
          </View>

          <HubLinkCard href="/IndieLabels" tone="outline" title="Small label? Featured drops and Runway Week" />
          <HubLinkCard href="/FitLab" tone="surface" title="Fit Lab · test samples on creators before production" />
          <HubLinkCard href="/DemandStudio" tone="ink" title="Made to Demand · only produce what’s pre-ordered" />
          <OrderToShipRow count={2} nextId="PC-48377" due="Dec 3" href="/SellerFulfill" />
          <HubLinkCard
            href="/SellerVerify"
            tone="alert"
            title="Confirm your business details by Dec 12. It’s required by US law now that you’re a high-volume seller."
            action="Confirm ›"
          />
          <HubLinkCard
            href="/ProInsights"
            tone="surface"
            square
            eyebrow="Free plan · this week"
            title="6 looks drove your 11 sales this week. See which with Pro."
            titleSize={15}
            action="See ›"
            actionColor={color.oxblood}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel="Pro tools" contentContainerStyle={{ gap: 8, paddingTop: 10, paddingHorizontal: 16 }}>
            {TOOLS.map((t) => (
              <ToolChip key={t.label} label={t.label} href={t.href} tone={t.tone} pro={t.pro} />
            ))}
          </ScrollView>

          {load === 'error' ? (
            <ErrorState what="your seller hub" onRetry={retry} style={{ paddingVertical: 40 }} />
          ) : (
            <>
              <ChipRow accessibilityLabel="Period" style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                {PERIODS.map((p) => (
                  <Chip
                    key={p}
                    label={p.toUpperCase()}
                    accessibilityLabel={p}
                    role="radio"
                    size="s"
                    selected={period === p}
                    onPress={() => setPeriod(p)}
                    style={{ height: 34, borderRadius: 17, paddingHorizontal: 14 }}
                  />
                ))}
              </ChipRow>

              <KpiGrid kpis={d.kpis} loading={loading} />
              <SalesBars bars={loading ? d.bars.map(() => 0) : d.bars} labels={d.days} period={period} />

              <View accessibilityLabel="Top pieces" style={{ marginTop: 24, marginHorizontal: 16 }}>
                <HubSectionHead title="Top pieces" linkLabel="Manage" linkHref="/Product" />
                {loading ? (
                  <HubRowSkeleton thumb />
                ) : load === 'empty' ? (
                  <EmptyState glyph="◻" title="No sales yet" body="Pieces that sell from looks show here, best first." actionLabel="+ Add a piece" actionHref="/AddPiece" style={{ paddingVertical: 24 }} />
                ) : (
                  TOP_PIECES.map((p) => <TopPieceRow key={p.name} piece={p} href="/Product" />)
                )}
              </View>

              <View accessibilityLabel="Recent orders" style={{ marginTop: 24, marginHorizontal: 16 }}>
                <HubSectionHead title="Recent orders" />
                {loading ? (
                  <HubRowSkeleton />
                ) : load === 'empty' ? (
                  <EmptyState glyph="▭" title="No orders yet" body="When a shopper buys from a look, the order shows here to ship." style={{ paddingVertical: 24 }} />
                ) : (
                  RECENT_ORDERS.map((o) => <RecentOrderRow key={o.id} order={o} />)
                )}
              </View>
            </>
          )}
          <View style={{ height: 24 }} />
        </Rise>
      </ScreenScroll>

      <BottomBar style={{ paddingHorizontal: 16, flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Button title="View storefront" variant="outline" size="m" href="/Storefront" style={{ height: 48, borderRadius: 24 }} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="+ Add a piece" size="m" href="/AddPiece" style={{ height: 48, borderRadius: 24 }} />
        </View>
      </BottomBar>
    </Screen>
  );
}
