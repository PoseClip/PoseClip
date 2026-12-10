import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

function SummaryLink({ label, value, href, onPress }: { label: string; value: string; href?: Href; onPress?: () => void }) {
  const router = useRouter();
  return (
    <Press
      accessibilityRole="button"
      accessibilityLabel={`${label}, ${value}`}
      pressScale={1}
      onPress={() => {
        onPress?.();
        if (href) router.push(href);
      }}
      style={{ minHeight: 44, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}
    >
      <Text size={14}>{label}</Text>
      <Text size={14} color={color.body}>
        {value} ›
      </Text>
    </Press>
  );
}

/** "Ship to · Brooklyn, NY 11216 ›": the compact address line in the bag summary. */
export function AddressRow({ value, href = '/Wallet', onPress }: { value: string; href?: Href; onPress?: () => void }) {
  return <SummaryLink label="Ship to" value={value} href={href} onPress={onPress} />;
}

/** "Pay with · Card ending 4821 ›": the compact payment line in the bag summary. */
export function PaymentRow({ value, href = '/Wallet', onPress }: { value: string; href?: Href; onPress?: () => void }) {
  return <SummaryLink label="Pay with" value={value} href={href} onPress={onPress} />;
}

/** Section eyebrow with an optional underlined "Change" link at the right (Checkout's Ship to). */
export function SectionHead({ title, changeHref, changeLabel = 'Change' }: { title: string; changeHref?: Href; changeLabel?: string }) {
  const router = useRouter();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: changeHref ? 44 : undefined, marginBottom: changeHref ? 0 : 4 }}>
      <Text size={11} weight={500} uppercase letterSpacing={1.4} color={color.sub} accessibilityRole="header">
        {title}
      </Text>
      {changeHref ? (
        <Press accessibilityRole="link" accessibilityLabel={`${changeLabel} ${title.toLowerCase()}`} pressScale={1} onPress={() => router.push(changeHref)} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text size={13} style={{ textDecorationLine: 'underline' }}>
            {changeLabel}
          </Text>
        </Press>
      ) : null}
    </View>
  );
}
