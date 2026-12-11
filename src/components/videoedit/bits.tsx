import React from 'react';
import { ScrollView, StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import { Chip, ChipRow, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FontName, fontStyleFor } from './model';

/** The 11 pt tracked head above each group in a tool panel ("Overlay", "Font", "Filter"). */
export function PanelHead({ children }: { children: string }) {
  return (
    <Label letterSpacing={1.5} color={color.sub} accessibilityRole="header">
      {children}
    </Label>
  );
}

/** A tool's panel: 14 pt top, 20 pt sides, 12 pt between groups; labelled for VoiceOver with the tool's name. */
export function Panel({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <View accessibilityLabel={name} style={{ paddingTop: 14, paddingHorizontal: 20, gap: 12 }}>
      {children}
    </View>
  );
}

/** 12 pt explanatory paragraph under a group. */
export function Note({ children }: { children: string }) {
  return (
    <Text size={12} lineHeight={1.45} color={color.sub}>
      {children}
    </Text>
  );
}

export interface OptionChipsProps<T extends string> {
  options: readonly T[];
  /** Which options are on: one value (radio) or a lookup (checkbox). */
  selected: T | ((option: T) => boolean);
  onPick: (option: T) => void;
  /** radio = one of a group (default), checkbox = several. */
  role?: 'radio' | 'checkbox';
  accessibilityLabel: string;
  labelFor?: (option: T) => string;
  /** Extra style per chip, e.g. a minimum width for the day chips. */
  chipStyle?: StyleProp<ViewStyle>;
}

/** A wrapping row of kit chips: the design's 44 pt pills, one or many selected. */
export function OptionChips<T extends string>({ options, selected, onPick, role = 'radio', accessibilityLabel, labelFor, chipStyle }: OptionChipsProps<T>) {
  const isOn = (o: T) => (typeof selected === 'function' ? selected(o) : selected === o);
  return (
    <ChipRow accessibilityLabel={accessibilityLabel} role={role === 'radio' ? 'radiogroup' : 'list'}>
      {options.map((o) => (
        <Chip key={o} label={labelFor ? labelFor(o) : o} selected={isOn(o)} role={role} onPress={() => onPick(o)} style={chipStyle} />
      ))}
    </ChipRow>
  );
}

/** A chip drawn in one of the six text fonts, so the choice reads as what it does. Same geometry as the kit Chip. */
export function FontChip({ name, selected, onPress, label }: { name: FontName; selected: boolean; onPress: () => void; label?: string }) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={label ?? name}
      accessibilityState={{ selected, checked: selected }}
      onPress={onPress}
      style={{
        height: 38,
        paddingHorizontal: 14,
        borderRadius: 19,
        borderWidth: 1,
        borderColor: selected ? color.ink : color.lineStrong,
        backgroundColor: selected ? color.ink : color.paper,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text size={15} color={selected ? color.paper : color.ink} numberOfLines={1} style={fontStyleFor(name)}>
        {name}
      </Text>
    </Press>
  );
}

export function FontChips({ selected, onPick, accessibilityLabel }: { selected: FontName; onPick: (f: FontName) => void; accessibilityLabel: string }) {
  const names: FontName[] = ['Classic', 'Serif', 'Script', 'Typewriter', 'Marker', 'Bold block'];
  return (
    <ChipRow accessibilityLabel={accessibilityLabel} role="radiogroup">
      {names.map((n) => (
        <FontChip key={n} name={n} selected={selected === n} onPress={() => onPick(n)} />
      ))}
    </ChipRow>
  );
}

export interface StepperProps {
  title: string;
  /** Shown between the buttons: "2.5s", "+10", "80%". */
  value: string;
  onLess: () => void;
  onMore: () => void;
  lessLabel: string;
  moreLabel: string;
  minHeight?: number;
  last?: boolean;
}

/** "Length  − 2.5s +": a row with two 44 pt round buttons around a live value. */
export function Stepper({ title, value, onLess, onMore, lessLabel, moreLabel, minHeight = 56, last }: StepperProps) {
  return (
    <View
      style={{
        minHeight,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: color.line,
      }}
    >
      <Text size={15}>{title}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <RoundButton glyph="−" accessibilityLabel={lessLabel} onPress={onLess} />
        <Text size={15} align="center" accessibilityLiveRegion="polite" style={{ minWidth: 52, fontVariant: ['tabular-nums'] }}>
          {value}
        </Text>
        <RoundButton glyph="+" accessibilityLabel={moreLabel} onPress={onMore} />
      </View>
    </View>
  );
}

function RoundButton({ glyph, accessibilityLabel, onPress }: { glyph: string; accessibilityLabel: string; onPress: () => void }) {
  return (
    <Press
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: color.lineStrong,
        backgroundColor: color.paper,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text size={20} lineHeight={1} color={color.ink}>
        {glyph}
      </Text>
    </Press>
  );
}

export interface PillButtonProps {
  title: string;
  onPress: () => void;
  /** Ink fill, as the "Done" state of a text row's Style button. */
  selected?: boolean;
  /** Keeps the button tappable and readable but announces it as disabled (the design's aria-disabled). */
  disabled?: boolean;
  destructive?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: 'button' | 'link';
  pressed?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** The design's plain 44 pt pill action: 13 pt sentence case, lineStrong outline. */
export function PillButton({ title, onPress, selected, disabled, destructive, accessibilityLabel, accessibilityRole = 'button', pressed, style }: PillButtonProps) {
  return (
    <Press
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !!disabled, selected: pressed }}
      onPress={() => {
        if (!disabled) onPress();
      }}
      style={[
        {
          minHeight: 44,
          paddingHorizontal: 14,
          borderRadius: 22,
          borderWidth: 1,
          borderColor: selected ? color.ink : color.lineStrong,
          backgroundColor: selected ? color.ink : color.paper,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.45 : 1,
        },
        style,
      ]}
    >
      <Text size={13} color={selected ? color.paper : destructive ? color.oxblood : color.ink}>
        {title}
      </Text>
    </Press>
  );
}

/** Horizontal strip that never shows a scrollbar. */
export function HStrip({
  children,
  style,
  contentContainerStyle,
  accessibilityRole,
  accessibilityLabel,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  accessibilityRole?: 'tablist' | 'radiogroup';
  accessibilityLabel?: string;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      style={style}
      contentContainerStyle={contentContainerStyle}
    >
      {children}
    </ScrollView>
  );
}

/** Dashed white outline around a text layer being placed or restyled. */
export const dashedOutline = (opacity = 1): ViewStyle => ({
  borderWidth: 1,
  borderStyle: 'dashed',
  borderColor: `rgba(255,255,255,${opacity})`,
  padding: 3,
  margin: -4,
});

export const shadowText = (c: string, radius: number, dy = 0): TextStyle => ({
  textShadowColor: c,
  textShadowOffset: { width: 0, height: dy },
  textShadowRadius: radius,
});
