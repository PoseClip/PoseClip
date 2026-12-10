import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface AccordionItemProps {
  /** Two-digit index shown in the left column ("01"). */
  n: string;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * One FAQ row (design/FAQ.dc.html): 30 pt index column, 16 pt question, a 20 pt
 * light "+" / "−" sign, hairline below; the 14 pt answer unfolds under it, indented 38 pt.
 */
export function AccordionItem({ n, question, answer, open, onToggle, style }: AccordionItemProps) {
  return (
    <View style={[{ borderBottomWidth: 1, borderBottomColor: color.line }, style]}>
      <Press
        accessibilityLabel={question}
        accessibilityState={{ expanded: open }}
        pressScale={1}
        onPress={onToggle}
        style={{ minHeight: 60, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 8 }}
      >
        <Text size={13} color={color.sub} style={{ width: 30 }}>
          {n}
        </Text>
        <Text size={16} lineHeight={1.3} style={{ flex: 1 }}>
          {question}
        </Text>
        <Text size={20} weight={300} accessible={false} style={{ width: 20, textAlign: 'center' }}>
          {open ? '−' : '+'}
        </Text>
      </Press>
      {open ? (
        <Text size={14} lineHeight={1.55} color={color.body} style={{ marginLeft: 38, marginBottom: 16 }}>
          {answer}
        </Text>
      ) : null}
    </View>
  );
}

/** Wraps a list of accordion rows with the design's 1 px ink rule on top. */
export function Accordion({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ borderTopWidth: 1, borderTopColor: color.ink }, style]}>{children}</View>;
}
