import React from "react";
import { View } from "react-native";
import { Press } from "@/ui";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";

/** Badge colors from the Wallet design, by card brand or address label. */
export const BADGE_BG: Record<string, string> = {
  PAY: color.ink,
  VISA: "#1F3A8A",
  MC: color.oxblood,
  MASTERCARD: color.oxblood,
  AMEX: "#2E6F8E",
  DISCOVER: "#B4532A",
  HOME: color.sub,
  WORK: color.sub,
  OTHER: color.sub,
};

/** The 44 × 30 card-art tile with the brand mark ("VISA", "MC", "PAY", "HOME"). */
export function CardBadge({
  badge,
  background,
}: {
  badge: string;
  background?: string;
}) {
  return (
    <View
      accessible={false}
      style={{
        width: 44,
        height: 30,
        borderRadius: 5,
        backgroundColor: background ?? BADGE_BG[badge] ?? color.sub,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        size={11}
        letterSpacing={0.8}
        color={color.paper}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {badge}
      </Text>
    </View>
  );
}

export interface WalletItemRowProps {
  name: string;
  meta: string;
  badge: string;
  isDefault: boolean;
  /** Second tap on Remove confirms. */
  confirming: boolean;
  onMakeDefault: () => void;
  onRemove: () => void;
}

/**
 * A saved card or address: badge, name, meta, a "Default" / "Set default" pill and,
 * when not the default, a two-step Remove → Confirm remove.
 */
export function WalletItemRow({
  name,
  meta,
  badge,
  isDefault,
  confirming,
  onMakeDefault,
  onRemove,
}: WalletItemRowProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        minHeight: 72,
        borderBottomWidth: 1,
        borderBottomColor: color.line,
        paddingVertical: 8,
      }}
    >
      <CardBadge badge={badge} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15}>{name}</Text>
        <Text size={12} color={color.sub}>
          {meta}
        </Text>
      </View>
      <Press
        accessibilityLabel={
          isDefault ? `${name} is your default` : `Set ${name} as default`
        }
        accessibilityState={{ selected: isDefault }}
        pressScale={isDefault ? 1 : 0.95}
        onPress={onMakeDefault}
        style={{
          height: 32,
          paddingHorizontal: 12,
          borderRadius: 16,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isDefault ? color.surface : "transparent",
          borderWidth: isDefault ? 0 : 1,
          borderColor: color.ink,
        }}
      >
        <Label letterSpacing={1}>{isDefault ? "Default" : "Set default"}</Label>
      </Press>
      {isDefault ? null : (
        <Press
          accessibilityLabel={
            confirming ? `Confirm remove ${name}` : `Remove ${name}`
          }
          pressScale={0.95}
          onPress={onRemove}
          style={{
            height: 32,
            paddingHorizontal: 10,
            borderRadius: 16,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: confirming ? color.oxblood : "transparent",
          }}
        >
          <Label
            letterSpacing={0.9}
            color={confirming ? color.paper : color.oxblood}
          >
            {confirming ? "Confirm remove" : "Remove"}
          </Label>
        </Press>
      )}
    </View>
  );
}
