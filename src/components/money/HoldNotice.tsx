import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { NEW_SELLER_HOLD_RATE, NEW_SELLER_PERIOD_DAYS, formatUSD, newSellerHold } from '@/lib/rules/fees';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { pct } from './format';

/**
 * New-seller reserve (first 30 days: 10% of each payout held 30 days for returns),
 * from newSellerHold. Renders nothing once the seller is past the new-seller period.
 */
export function HoldNotice({ payoutCents, sellerAgeDays, style }: { payoutCents: number; sellerAgeDays: number; style?: StyleProp<ViewStyle> }) {
  const h = newSellerHold(payoutCents, sellerAgeDays);
  if (h.heldCents === 0) return null;
  return (
    <View accessibilityRole="summary" style={[{ padding: 14, borderRadius: 14, backgroundColor: '#FBEDE8', gap: 4 }, style]}>
      <Label color={color.oxblood}>New seller hold</Label>
      <Text size={13} lineHeight={1.45} color={color.body}>
        {`For your first ${NEW_SELLER_PERIOD_DAYS} days, ${pct(NEW_SELLER_HOLD_RATE)} of each payout is held for ${h.releaseAfterDays} days to cover returns. ${formatUSD(h.heldCents, { cents: true })} of this payout is held; ${formatUSD(h.releasedCents, { cents: true })} is paid on Friday.`}
      </Text>
    </View>
  );
}
