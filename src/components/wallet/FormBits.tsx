import React, { useState } from "react";
import {
  StyleProp,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { Chip, ChipRow, Icon, Press, Switch } from "@/ui";
import { Display, Label, Text } from "@/theme/Text";
import { color, font } from "@/theme/tokens";
import { formatTin } from "./format";

/** Green confirmation colors used by every "done" panel in these designs. */
export const DONE_BG = "#EAF4EE";
export const DONE_FG = "#1F5A38";

/** Eyebrow + 32 pt light title + optional 14 pt intro (padding 4/16/14), as on CashOut, TaxW9, WalletAddCard. */
export function FormHead({
  eyebrow,
  title,
  intro,
  style,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        { paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 },
        style,
      ]}
    >
      <Label color={color.sub}>{eyebrow}</Label>
      <Display
        size={32}
        lineHeight={1.05}
        style={{ marginTop: 4 }}
        accessibilityRole="header"
      >
        {title}
      </Display>
      {intro ? (
        <Text
          size={14}
          lineHeight={1.45}
          color={color.body}
          style={{ marginTop: 8 }}
        >
          {intro}
        </Text>
      ) : null}
    </View>
  );
}

/** "1 · Name": an 11 pt tracked head with an ink hairline above (the tax forms' numbered steps). */
export function FormSection({ title }: { title: string }) {
  return (
    <View
      style={{ paddingTop: 8, borderTopWidth: 1, borderTopColor: color.ink }}
    >
      <Label color={color.sub} accessibilityRole="header">
        {title}
      </Label>
    </View>
  );
}

export interface LineFieldProps extends TextInputProps {
  label: string;
  /** Right of the input, bottom-aligned (brand name, Show/Hide). */
  right?: React.ReactNode;
  hint?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

/** The forms' underlined field: 11 pt tracked label, 48 pt input, 1 pt ink underline. */
export function LineField({
  label,
  right,
  hint,
  containerStyle,
  style,
  ...rest
}: LineFieldProps) {
  return (
    <View style={[{ gap: 2 }, containerStyle]}>
      <Label color={color.sub}>{label}</Label>
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={color.placeholder}
          selectionColor={color.oxblood}
          autoCorrect={false}
          {...rest}
          style={[
            {
              flex: 1,
              // Lets fields share a row (City / State / ZIP, Expiry / Security code) without overflowing.
              minWidth: 0,
              height: 48,
              padding: 0,
              borderBottomWidth: 1,
              borderBottomColor: color.ink,
              fontFamily: font.regular,
              fontSize: 16,
              color: color.ink,
            },
            style,
          ]}
        />
        {right}
      </View>
      {hint ? (
        <Text size={12} color={color.sub}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

/** The 32 pt "Show / Hide" pill beside a masked field. */
export function ShowHidePill({
  shown,
  onPress,
  what,
}: {
  shown: boolean;
  onPress: () => void;
  what: string;
}) {
  return (
    <Press
      accessibilityLabel={`${shown ? "Hide" : "Show"} ${what}`}
      onPress={onPress}
      pressScale={0.95}
      style={{
        height: 32,
        paddingHorizontal: 10,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: color.lineStrong,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
      }}
    >
      <Text size={11}>{shown ? "Hide" : "Show"}</Text>
    </Press>
  );
}

export interface MaskedFieldProps extends Omit<
  LineFieldProps,
  "secureTextEntry" | "right"
> {
  /** Spoken in the Show/Hide button ("Show Social Security number"). */
  what?: string;
}

/**
 * A sensitive field hidden by default (secureTextEntry) with a Show/Hide pill.
 * Values stay in the caller's local state; never log them.
 */
export function MaskedField({ what, label, ...rest }: MaskedFieldProps) {
  const [shown, setShown] = useState(false);
  return (
    <LineField
      label={label}
      secureTextEntry={!shown}
      autoComplete="off"
      autoCorrect={false}
      autoCapitalize="none"
      importantForAutofill="no"
      contextMenuHidden={!shown}
      {...rest}
      style={[{ letterSpacing: 1 }, rest.style]}
      right={
        <ShowHidePill
          shown={shown}
          onPress={() => setShown((v) => !v)}
          what={what ?? label}
        />
      }
    />
  );
}

/** SSN or EIN, formatted 123-45-6789 / 12-3456789 as typed, masked until Show. */
export function SsnField({
  kind,
  value,
  onChange,
}: {
  kind: "ssn" | "ein";
  value: string;
  onChange: (formatted: string) => void;
}) {
  const label =
    kind === "ssn"
      ? "Social Security number"
      : "Employer identification number";
  return (
    <MaskedField
      label={label}
      value={value}
      onChangeText={(t) => onChange(formatTin(t, kind))}
      placeholder={kind === "ssn" ? "123-45-6789" : "12-3456789"}
      keyboardType="number-pad"
      maxLength={kind === "ssn" ? 11 : 10}
    />
  );
}

/** "Type your full name to sign" plus the date line under it. */
export function SignatureField({
  value,
  onChangeText,
  placeholder,
  dateLine,
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  dateLine: string;
}) {
  return (
    <>
      <LineField
        label="Type your full name to sign"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        autoComplete="name"
        textContentType="name"
        autoCapitalize="words"
      />
      <Text size={12} color={color.sub}>
        {dateLine}
      </Text>
    </>
  );
}

/** 22 pt checkbox (ink when ticked) with 13 pt text; pass Text children for inline links. */
export function TickRow({
  checked,
  onChange,
  children,
  accessibilityLabel,
  style,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  children: React.ReactNode;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked }}
      pressScale={1}
      onPress={() => onChange(!checked)}
      style={[
        {
          minHeight: 44,
          flexDirection: "row",
          alignItems: "flex-start",
          gap: 12,
          paddingVertical: 4,
        },
        style,
      ]}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          marginTop: 1,
          backgroundColor: checked ? color.ink : "transparent",
          borderWidth: checked ? 0 : 1.5,
          borderColor: color.muted,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked ? (
          <Icon name="check" size={14} color={color.paper} strokeWidth={2.4} />
        ) : null}
      </View>
      <Text size={13} lineHeight={1.5} style={{ flex: 1 }}>
        {children}
      </Text>
    </Press>
  );
}

/** One-of-many pills (tax classification, ID type, address label): the kit Chip in a radiogroup. */
export function ChoiceChips<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  lead,
}: {
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
  accessibilityLabel: string;
  lead?: string;
}) {
  return (
    <ChipRow
      accessibilityLabel={accessibilityLabel}
      style={{ columnGap: 6, alignItems: "center" }}
    >
      {lead ? (
        <Text size={12} color={color.sub}>
          {lead}
        </Text>
      ) : null}
      {options.map(([id, label]) => (
        <Chip
          key={id}
          label={label}
          selected={value === id}
          onPress={() => onChange(id)}
        />
      ))}
    </ChipRow>
  );
}

/** The 22 pt status chip: "Needed" (oxblood on blush) or "On file" (green). */
export function StatusChip({
  label,
  tone,
}: {
  label: string;
  tone: "needed" | "ok";
}) {
  return (
    <View
      style={{
        height: 22,
        paddingHorizontal: 9,
        borderRadius: 11,
        justifyContent: "center",
        backgroundColor: tone === "ok" ? DONE_BG : "#FBEDE8",
      }}
    >
      <Text
        size={11}
        color={tone === "ok" ? color.success : color.oxblood}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

/** Green status panel after a submit ("Form W-9 submitted …"). */
export function DoneBanner({
  title,
  children,
  style,
}: {
  title?: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      accessibilityRole="summary"
      accessibilityLiveRegion="polite"
      style={[
        { padding: 16, borderRadius: 16, backgroundColor: DONE_BG },
        style,
      ]}
    >
      {title ? (
        <Text size={16} weight={500} color={DONE_FG}>
          {title}
        </Text>
      ) : null}
      <Text size={14} lineHeight={1.5} color={DONE_FG}>
        {children}
      </Text>
    </View>
  );
}

/** The form's alert line (13 pt oxblood, reserved 18 pt even when empty). */
export function FormError({ message }: { message: string }) {
  return (
    <Text
      size={13}
      color={color.oxblood}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={{ minHeight: 18 }}
    >
      {message}
    </Text>
  );
}

/** "Make this my default": 15 pt label and the kit switch, 44 pt tall. */
export function DefaultSwitch({
  title,
  value,
  onValueChange,
}: {
  title: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  return (
    <View
      style={{
        minHeight: 44,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <Text size={15} style={{ flex: 1 }}>
        {title}
      </Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        accessibilityLabel={title}
      />
    </View>
  );
}

/** 12 pt gray fine print with inline links. */
export function FinePrint({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style}>
      <Text size={12} lineHeight={1.5} color={color.sub}>
        {children}
      </Text>
    </View>
  );
}

/** An inline underlined link inside running text. */
export function InlineTextLink({
  children,
  onPress,
  size = 12,
  color: c = color.sub,
}: {
  children: string;
  onPress: () => void;
  size?: number;
  color?: string;
}) {
  return (
    <Text
      size={size}
      color={c}
      accessibilityRole="link"
      onPress={onPress}
      style={{ textDecorationLine: "underline" }}
    >
      {children}
    </Text>
  );
}
