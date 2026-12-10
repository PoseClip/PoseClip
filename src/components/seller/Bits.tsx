import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Press } from '@/ui';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Eyebrow ("Seller hub"), 32 pt light title and a 14 pt intro (SellerVerify, ShopifyImport). */
export function PageIntro({ eyebrow, title, body, style }: { eyebrow?: string; title: string; body?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }, style]}>
      {eyebrow ? <Label color={color.sub}>{eyebrow}</Label> : null}
      <Display size={32} accessibilityRole="header" style={{ marginTop: 4 }}>
        {title}
      </Display>
      {body ? (
        <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}

/** Verification row: "Government ID / Ines Duarte · checked by Stripe Identity / Verified". */
export function VerifyStep({ title, detail, status = 'Verified', statusColor = color.success }: { title: string; detail: string; status?: string; statusColor?: string }) {
  return (
    <View accessible accessibilityLabel={`${title}, ${detail}, ${status}`} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, borderBottomWidth: 1, borderBottomColor: color.line }}>
      <View style={{ flex: 1 }}>
        <Text size={15}>{title}</Text>
        <Text size={12} color={color.sub}>
          {detail}
        </Text>
      </View>
      <Text size={12} color={statusColor}>
        {status}
      </Text>
    </View>
  );
}

/** Rounded note on the warm surface (14 radius, 13 pt). Children may include a bold lead-in. */
export function SellerNote({ children, radius = 14, background = color.surface, textColor = color.ink, size = 13, style }: { children: React.ReactNode; radius?: number; background?: string; textColor?: string; size?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingVertical: 12, paddingHorizontal: 14, borderRadius: radius, backgroundColor: background }, style]}>
      <Text size={size} lineHeight={1.5} color={textColor}>
        {children}
      </Text>
    </View>
  );
}

/** 22 pt check box: ink fill with ✓ when on, 1.5 pt muted outline when off. */
export function CheckBox({ on }: { on: boolean }) {
  return (
    <View accessible={false} style={{ width: 22, height: 22, borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : 'transparent', borderWidth: on ? 0 : 1.5, borderColor: color.muted }}>
      {on ? (
        <Text size={13} color={color.paper}>
          ✓
        </Text>
      ) : null}
    </View>
  );
}

/** Checkbox row with title + meta on the left and the box on the right (Shopify collections). */
export function BoxCheckRow({ title, meta, checked, onChange }: { title: string; meta?: string; checked: boolean; onChange: (next: boolean) => void }) {
  return (
    <Press
      pressScale={1}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={meta ? `${title}, ${meta}` : title}
      onPress={() => onChange(!checked)}
      style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, minHeight: 52, borderBottomWidth: 1, borderBottomColor: color.line }}
    >
      <View style={{ flex: 1 }}>
        <Text size={15}>{title}</Text>
        {meta ? (
          <Text size={12} color={color.sub}>
            {meta}
          </Text>
        ) : null}
      </View>
      <CheckBox on={checked} />
    </Press>
  );
}

/** Box-left certification checkbox (13 pt copy), as on SellerVerify. */
export function CertifyRow({ checked, onChange, children }: { checked: boolean; onChange: (next: boolean) => void; children: string }) {
  return (
    <Press pressScale={1} accessibilityRole="checkbox" accessibilityState={{ checked }} accessibilityLabel={children} onPress={() => onChange(!checked)} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', minHeight: 44 }}>
      <CheckBox on={checked} />
      <Text size={13} lineHeight={1.5} style={{ flex: 1 }}>
        {children}
      </Text>
    </Press>
  );
}

/** 56 pt ink circle with a white check (done states). */
export function DoneMark() {
  return (
    <View accessible={false} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={24} height={24} viewBox="0 0 24 24">
        <Path d="M5 12l5 5 9-10" fill="none" stroke={color.paper} strokeWidth={2} />
      </Svg>
    </View>
  );
}

/** Full-width 54 pt pill that looks disabled (#EDEDEA / placeholder gray) until `ready`, but stays tappable like the design. */
export function GatedButton({ title, ready, onPress, letterSpacing = 2, accessibilityHint }: { title: string; ready: boolean; onPress: () => void; letterSpacing?: number; accessibilityHint?: string }) {
  return (
    <Press
      onPress={onPress}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !ready }}
      style={{ height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: ready ? color.ink : '#EDEDEA' }}
    >
      <Label letterSpacing={letterSpacing} color={ready ? color.paper : color.placeholder}>
        {title}
      </Label>
    </Press>
  );
}
