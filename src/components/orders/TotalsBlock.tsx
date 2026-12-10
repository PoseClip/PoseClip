import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface TotalsRowProps {
  label: string;
  /** Gray note after the label ("· collected by POSECLIP"). */
  note?: string;
  value: string;
  /** Whole row in `sub` gray (Bag's "Tax · Calculated at checkout"). */
  muted?: boolean;
  /** 17 pt row with a hairline above (Total). */
  total?: boolean;
  padTop?: number;
  padBottom?: number;
  style?: StyleProp<ViewStyle>;
}

/** One label / value line in an order summary (14 pt; 17 pt for the total). */
export function TotalsRow({ label, note, value, muted, total, padTop = 4, padBottom = 4, style }: TotalsRowProps) {
  const fg = muted ? color.sub : color.ink;
  const size = total ? 17 : 14;
  return (
    <View
      accessible
      accessibilityLabel={`${label}${note ? ` ${note}` : ''}, ${value}`}
      style={[{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, paddingTop: total ? 10 : padTop, paddingBottom: total ? 10 : padBottom, borderTopWidth: total ? 1 : 0, borderTopColor: color.line }, style]}
    >
      <Text size={size} color={fg} style={{ flexShrink: 1 }}>
        {label}
        {note ? (
          <Text size={size} color={color.sub}>
            {' '}
            {note}
          </Text>
        ) : null}
      </Text>
      <Text size={size} color={fg}>
        {value}
      </Text>
    </View>
  );
}

/** The summary block: an ink hairline on top, then TotalsRows and any fine print. */
export function TotalsBlock({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View accessibilityLabel="Order summary" style={[{ borderTopWidth: 1, borderTopColor: color.ink }, style]}>
      {children}
    </View>
  );
}

/** The fit / price disclaimer printed under the bag and checkout summaries, word for word. */
export function FitFinePrint({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <Text size={11} lineHeight={1.5} color={color.sub} style={style}>
      Fit, size and color can still vary. Fit matches, size picks and reviews are a guide, not a guarantee, and colors on screen may look different in person. Prices are set by each seller and can change until you check out. POSECLIP isn’t responsible for how a piece fits or looks; returns follow the seller’s policy, and your rights under consumer law aren’t affected.
    </Text>
  );
}
