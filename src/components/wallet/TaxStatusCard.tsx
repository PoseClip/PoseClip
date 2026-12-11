import React from "react";
import { View } from "react-native";
import { Href, useRouter } from "expo-router";
import { Press } from "@/ui";
import { Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { StatusChip } from "./FormBits";

export interface TaxStatusCardProps {
  title: string;
  chip: string;
  tone: "needed" | "ok";
  line: string;
  /** "Update tax information" link target, shown when a form is on file. */
  updateHref?: Href;
}

/** TaxInfo's ink-outlined status card: 17 pt title + chip, 13 pt detail, optional update link. */
export function TaxStatusCard({
  title,
  chip,
  tone,
  line,
  updateHref,
}: TaxStatusCardProps) {
  const router = useRouter();
  return (
    <View
      style={{
        marginHorizontal: 16,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: color.ink,
        gap: 6,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text size={17} style={{ flex: 1 }}>
          {title}
        </Text>
        <StatusChip label={chip} tone={tone} />
      </View>
      <Text size={13} lineHeight={1.5} color={color.body}>
        {line}
      </Text>
      {updateHref ? (
        <Press
          accessibilityRole="link"
          pressScale={1}
          onPress={() => router.push(updateHref)}
          style={{
            minHeight: 44,
            justifyContent: "center",
            alignSelf: "flex-start",
          }}
        >
          <Text size={14} style={{ textDecorationLine: "underline" }}>
            Update tax information
          </Text>
        </Press>
      ) : null}
    </View>
  );
}
