import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CREATOR_SHARE_OF_FEE, SELLER_HUB_FEE, formatUSD, splitSellerHubSale } from '@/lib/rules/fees';

const pct = (r: number) => `${Math.round(r * 100)}%`;

/**
 * What the seller gets for one sale at `priceCents`, from src/lib/rules/fees.ts:
 * the flat Seller Hub fee, card processing on top, and the creator's share
 * when a tagged look made the sale. "10% of it" opens /CreatorCommission.
 */
export function FeePreview({ priceCents }: { priceCents: number }) {
  const router = useRouter();
  const look = splitSellerHubSale(priceCents, { creatorDrove: true });
  const shop = splitSellerHubSale(priceCents, { creatorDrove: false });
  const money = (c: number) => formatUSD(c, { cents: true });
  return (
    <View style={{ marginTop: 4, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface }} accessibilityLiveRegion="polite">
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
        <Text size={13} lineHeight={1.6} style={{ flexShrink: 1 }}>
          Sold from a tagged look
        </Text>
        <Text size={15} lineHeight={1.4}>
          You get {money(look.designerNetCents)}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
        <Text size={13} lineHeight={1.6} color={color.sub} style={{ flexShrink: 1 }}>
          Sold from your shop or search
        </Text>
        <Text size={13} lineHeight={1.6} color={color.sub}>
          You get {money(shop.designerNetCents)}
        </Text>
      </View>
      <Text size={12} lineHeight={1.6} color={color.sub} style={{ marginTop: 4 }}>
        {formatUSD(priceCents)} minus the {pct(SELLER_HUB_FEE)} Seller Hub fee ({formatUSD(shop.feeCents)}) and card processing ({money(shop.cardProcessingCents)}). When a look made the sale,{' '}
        <Text size={12} color={color.sub} accessibilityRole="link" onPress={() => router.push('/CreatorCommission')} style={{ textDecorationLine: 'underline' }}>
          {pct(CREATOR_SHARE_OF_FEE)} of it
        </Text>{' '}
        ({formatUSD(look.creatorCents)}) goes to the creator. Sales tax is added for the shopper and paid by us.
      </Text>
    </View>
  );
}
