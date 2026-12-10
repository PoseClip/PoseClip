import React from "react";
import { View } from "react-native";
import { Press } from "@/ui";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { RadioDot } from "@/components/orders";

export interface PayoutMethodCardProps {
  name: string;
  when: string;
  /** Short mark in the 40 × 28 tile ("CH", "Pay"). */
  mono: string;
  /** Black tile (Apple Pay) instead of the surface tile. */
  darkMono?: boolean;
  fee: string;
  get: string;
  /** Oxblood line under the numbers ("Unlock with $10,000 …"). */
  note?: string;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
}

/** CashOut's payout option card: radio card with mono tile, Fee / You receive grid and an optional note. */
export function PayoutMethodCard({
  name,
  when,
  mono,
  darkMono,
  fee,
  get,
  note,
  selected,
  disabled,
  onPress,
}: PayoutMethodCardProps) {
  return (
    <Press
      accessibilityRole="radio"
      accessibilityLabel={`${name}. ${when}. Fee ${fee}. You receive ${get}.${note ? " " + note : ""}`}
      accessibilityState={{ selected, checked: selected, disabled: !!disabled }}
      pressScale={disabled ? 1 : 0.98}
      onPress={() => {
        if (!disabled) onPress();
      }}
      style={{
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 14,
        backgroundColor: color.paper,
        borderWidth: selected ? 2 : 1,
        borderColor: selected ? color.ink : color.lineStrong,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            flex: 1,
          }}
        >
          <View
            accessible={false}
            style={{
              width: 40,
              height: 28,
              borderRadius: 6,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: darkMono ? "#000000" : color.surface,
            }}
          >
            <Text
              size={11}
              weight={600}
              color={darkMono ? color.paper : color.ink}
            >
              {mono}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text size={15}>{name}</Text>
            <Text size={12} color={color.sub}>
              {when}
            </Text>
          </View>
        </View>
        <RadioDot on={selected} />
      </View>
      <View
        style={{
          flexDirection: "row",
          marginTop: 10,
          paddingTop: 10,
          borderTopWidth: 1,
          borderTopColor: color.line,
        }}
      >
        <View style={{ flex: 1 }}>
          <Label letterSpacing={1.2} color={color.sub}>
            Fee
          </Label>
          <Text size={15} weight={600}>
            {fee}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Label letterSpacing={1.2} color={color.sub}>
            You receive
          </Label>
          <Text size={15} weight={600}>
            {get}
          </Text>
        </View>
      </View>
      {note ? (
        <Text
          size={12}
          lineHeight={1.45}
          color={color.oxblood}
          style={{ marginTop: 8 }}
        >
          {note}
        </Text>
      ) : null}
    </Press>
  );
}

/** One line of the review box: label and amount, regular or 600 weight. */
export function ReviewLine({
  label,
  amount,
  strong,
  size = 14,
}: {
  label: string;
  amount: string;
  strong?: boolean;
  size?: number;
}) {
  return (
    <View
      style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}
    >
      <Text
        size={size}
        lineHeight={1.6}
        weight={strong ? 600 : 400}
        style={{ flexShrink: 1 }}
      >
        {label}
      </Text>
      <Text size={size} lineHeight={1.6} weight={strong ? 600 : 400}>
        {amount}
      </Text>
    </View>
  );
}
