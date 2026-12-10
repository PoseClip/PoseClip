import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface FitLineInput {
  /** Who reported it, e.g. "Noor" or "@ava.lune". Omit for an anonymous line ("wore size 28"). */
  who?: string;
  /** Self-reported height, e.g. "5′6″". */
  height?: string;
  /** Self-reported size worn. */
  size: string;
  /** Self-reported fit, e.g. "runs small", "true to size". */
  fit?: string;
  /** Free note, e.g. "sized up for the shoulder." */
  note?: string;
  /** "wears" (default) or "wore". */
  tense?: 'wears' | 'wore';
}

/**
 * Builds the self-reported fit sentence the design uses everywhere:
 *   { who: 'Noor', size: 'S', fit: 'runs small' }                → "Noor wears S · runs small"
 *   { who: 'Noor', size: 'S', note: 'sized up for the shoulder.' } → "Noor wears S, sized up for the shoulder."
 *   { height: '5′6″', size: '28', fit: 'true to size', tense: 'wore' } → "5′6″ · wore size 28 · true to size"
 * Only height, size worn and fit are ever shown: nothing is inferred about the body.
 */
export function fitLine({ who, height, size, fit, note, tense = 'wears' }: FitLineInput): string {
  const wears = who ? `${who} ${tense} ${size}` : `${tense} size ${size}`;
  const parts = [height, wears, fit].filter(Boolean) as string[];
  const line = parts.join(' · ');
  return note ? `${line}, ${note}` : line;
}

export interface FitRowProps extends FitLineInput {
  textSize?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

/** One line of self-reported fit ("Noor wears S · runs small"). */
export function FitRow({ textSize = 12, color: c = color.body, style, ...input }: FitRowProps) {
  return (
    <View style={style}>
      <Text size={textSize} color={c}>
        {fitLine(input)}
      </Text>
    </View>
  );
}

export interface FitScaleProps {
  /** Headline, e.g. "Fits true to size". */
  title: string;
  /** Right-side meta, e.g. "87% of 312 reviewers". */
  meta?: string;
  /** Where the marker sits, 0 (runs small) to 1 (runs large). */
  position: number;
  /** The three ends, left to right. */
  labels?: readonly [string, string, string];
  /** Which label is the verdict (bold). */
  activeIndex?: 0 | 1 | 2;
  /** Note under the scale, e.g. "Width: regular · Shoulder: relaxed · …". */
  note?: string;
  style?: StyleProp<ViewStyle>;
}

/** The boxed fit scale from the product page: reviewers' aggregate, a marker on a three-way track. */
export function FitScale({ title, meta, position, labels = ['Runs small', 'True to size', 'Runs large'], activeIndex = 1, note, style }: FitScaleProps) {
  const left = `${Math.round(Math.min(1, Math.max(0, position)) * 100)}%` as const;
  return (
    <View accessibilityLabel={`Fit. ${title}${meta ? `, ${meta}` : ''}${note ? `. ${note}` : ''}`} style={[{ padding: 14, borderWidth: 1, borderColor: color.ink }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Text size={15} weight={500}>
          {title}
        </Text>
        {meta ? (
          <Text size={11} color={color.sub}>
            {meta}
          </Text>
        ) : null}
      </View>
      <View accessible={false} style={{ marginTop: 16, marginBottom: 8, height: 4, backgroundColor: color.line }}>
        <View style={{ position: 'absolute', left: '33.3%', top: -4, width: 1, height: 12, backgroundColor: '#8E8E88' }} />
        <View style={{ position: 'absolute', left: '66.6%', top: -4, width: 1, height: 12, backgroundColor: '#8E8E88' }} />
        <View style={{ position: 'absolute', left, top: -6, width: 16, height: 16, marginLeft: -8, borderRadius: 8, backgroundColor: color.ink, borderWidth: 3, borderColor: color.paper, shadowColor: color.ink, shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 0, height: 0 } }} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {labels.map((l, i) => (
          <Label key={l} letterSpacing={1} weight={i === activeIndex ? 600 : 400} color={i === activeIndex ? color.ink : color.sub}>
            {l}
          </Label>
        ))}
      </View>
      {note ? (
        <Text size={12} color={color.body} style={{ marginTop: 10 }}>
          {note}
        </Text>
      ) : null}
    </View>
  );
}
