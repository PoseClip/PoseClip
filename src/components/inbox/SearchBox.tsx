import React from 'react';
import { StyleProp, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { Icon } from '@/ui';
import { color, font } from '@/theme/tokens';

/** The 44 pt rounded search field with a 16 pt magnifier (design/Inbox "Search messages"). */
export function SearchBox({ label, containerStyle, ...rest }: TextInputProps & { label: string; containerStyle?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height: 44, borderRadius: 22, backgroundColor: color.field, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14 }, containerStyle]}>
      <Icon name="search" size={16} strokeWidth={1.5} />
      <TextInput
        accessibilityLabel={label}
        placeholder={label}
        placeholderTextColor={color.placeholder}
        selectionColor={color.oxblood}
        returnKeyType="search"
        autoCorrect={false}
        clearButtonMode="while-editing"
        {...rest}
        style={[{ flex: 1, height: 44, padding: 0, fontFamily: font.regular, fontSize: 15, color: color.ink }, rest.style]}
      />
    </View>
  );
}
