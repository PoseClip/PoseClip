import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface OrderCardProps {
  /** "Order PC-48213". */
  number: string;
  seller: string;
  /** Seller name in `sub` gray (the shipped card) instead of ink. */
  sellerMuted?: boolean;
  children: React.ReactNode;
  /** Two equal cells along the bottom edge, split by an ink hairline (Track package | Message seller). */
  footer?: { label: string; href?: Href; onPress?: () => void }[];
  style?: StyleProp<ViewStyle>;
}

/** The ink-framed order card from Orders: eyebrow strip on top, body, optional split footer. */
export function OrderCard({ number, seller, sellerMuted, children, footer, style }: OrderCardProps) {
  const router = useRouter();
  return (
    <View accessibilityLabel={`${number}, ${seller}`} style={[{ borderWidth: 1, borderColor: color.ink }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, paddingVertical: 10, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: color.ink }}>
        <Label letterSpacing={1.5}>{number}</Label>
        <Label letterSpacing={1.5} color={sellerMuted ? color.sub : color.ink}>
          {seller}
        </Label>
      </View>
      {children}
      {footer?.length ? (
        <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: color.ink }}>
          {footer.map((f, i) => (
            <Press
              key={f.label}
              pressScale={1}
              onPress={() => {
                f.onPress?.();
                if (f.href) router.push(f.href);
              }}
              style={{ flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRightWidth: i < footer.length - 1 ? 1 : 0, borderRightColor: color.ink }}
            >
              <Label letterSpacing={1.4}>{f.label}</Label>
            </Press>
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** Two 40 pt outline pills side by side inside a card (Message seller · Cancel order). */
export function CardActions({ actions, style }: { actions: { label: string; href?: Href; onPress?: () => void; destructive?: boolean }[]; style?: StyleProp<ViewStyle> }) {
  const router = useRouter();
  return (
    <View style={[{ flexDirection: 'row', gap: 8 }, style]}>
      {actions.map((a) => (
        <Press
          key={a.label}
          onPress={() => {
            a.onPress?.();
            if (a.href) router.push(a.href);
          }}
          style={{ flex: 1, height: 40, borderRadius: 20, borderWidth: 1, borderColor: a.destructive ? color.oxblood : color.ink, alignItems: 'center', justifyContent: 'center' }}
        >
          <Label letterSpacing={1.2} color={a.destructive ? color.oxblood : color.ink}>
            {a.label}
          </Label>
        </Press>
      ))}
    </View>
  );
}
