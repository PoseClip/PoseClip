import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { RadioDot } from '@/components/orders';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ProBadge } from './ProBadge';
import { PriceTag } from './PriceTag';

export interface PlanCardProps {
  name: string;
  price: string;
  per: string;
  blurb: string;
  pro?: boolean;
  selected: boolean;
  onPress: () => void;
}

/** A plan to pick: radio card (radius 18), 2 pt ink border when picked, name + PRO badge, dot, price and blurb. */
export function PlanCard({ name, price, per, blurb, pro, selected, onPress }: PlanCardProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={`${name}, ${price} ${per}`}
      accessibilityHint={blurb}
      accessibilityState={{ selected, checked: selected }}
      onPress={onPress}
      style={{ padding: 16, borderRadius: 18, backgroundColor: color.paper, gap: 4, borderWidth: selected ? 2 : 1, borderColor: selected ? color.ink : color.lineStrong }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 }}>
          <Text size={18}>{name}</Text>
          {pro ? <ProBadge /> : null}
        </View>
        <RadioDot on={selected} />
      </View>
      <PriceTag price={price} per={per} />
      <Text size={13} lineHeight={1.45} color={color.body}>
        {blurb}
      </Text>
    </Press>
  );
}
