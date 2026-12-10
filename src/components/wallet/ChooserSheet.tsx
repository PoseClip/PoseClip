import React from "react";
import { ScrollView, View } from "react-native";
import { Press, Icon, Sheet, SheetTitle } from "@/ui";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";

export interface ChooserOption {
  value: string;
  label: string;
  /** Small right-side text ("NY"). */
  meta?: string;
}

/** A bottom sheet with one radio list (US state, country). Picks and closes. */
export function ChooserSheet({
  visible,
  title,
  options,
  value,
  onPick,
  onClose,
}: {
  visible: boolean;
  title: string;
  options: ChooserOption[];
  value: string;
  onPick: (v: string) => void;
  onClose: () => void;
}) {
  return (
    <Sheet visible={visible} onClose={onClose} title={title} maxHeight={0.7}>
      <SheetTitle title={title} />
      <ScrollView
        accessibilityRole="radiogroup"
        style={{ marginTop: 8 }}
        showsVerticalScrollIndicator={false}
      >
        {options.map((o, i) => {
          const on = o.value === value;
          return (
            <Press
              key={o.value}
              accessibilityRole="radio"
              accessibilityLabel={o.label}
              accessibilityState={{ selected: on, checked: on }}
              pressScale={1}
              onPress={() => {
                onPick(o.value);
                onClose();
              }}
              style={{
                minHeight: 48,
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                borderBottomWidth: i === options.length - 1 ? 0 : 1,
                borderBottomColor: color.line,
              }}
            >
              <Text size={15} style={{ flex: 1 }}>
                {o.label}
              </Text>
              {o.meta ? <Label color={color.sub}>{o.meta}</Label> : null}
              <View style={{ width: 20, alignItems: "center" }}>
                {on ? <Icon name="check" size={18} color={color.ink} /> : null}
              </View>
            </Press>
          );
        })}
      </ScrollView>
    </Sheet>
  );
}

/** A field-shaped button that opens a chooser: 11 pt label, 48 pt value with chevron, ink underline. */
export function ChooserField({
  label,
  value,
  placeholder,
  onPress,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onPress: () => void;
}) {
  return (
    <View style={{ gap: 2 }}>
      <Label color={color.sub}>{label}</Label>
      <Press
        accessibilityLabel={`${label}: ${value || placeholder || "not set"}`}
        accessibilityHint="Opens a list to choose from"
        pressScale={1}
        onPress={onPress}
        style={{
          height: 48,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 4,
          borderBottomWidth: 1,
          borderBottomColor: color.ink,
        }}
      >
        <Text
          size={16}
          color={value ? color.ink : color.placeholder}
          numberOfLines={1}
          style={{ flex: 1 }}
        >
          {value || placeholder}
        </Text>
        <Icon name="chevronDown" size={16} color={color.sub} />
      </Press>
    </View>
  );
}
