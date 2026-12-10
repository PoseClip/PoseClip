import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Mask an account to its last four, as the designs print it: "Chase •• 6620". Never pass a full number. */
export const maskAccount = (bank: string, last4: string) => `${bank} •• ${last4.slice(-4)}`;

export interface BankAccount {
  bank: string;
  last4: string;
  /** "Checking · since Sep 2026". */
  meta: string;
}

export interface StatusChipProps {
  label: string;
  tone: 'ok' | 'hold';
}

/** 24 pt status pill: green "Verified" or oxblood "On hold 24 h". */
export function StatusChip({ label, tone }: StatusChipProps) {
  return (
    <View style={{ height: 24, paddingHorizontal: 10, borderRadius: 12, justifyContent: 'center', backgroundColor: tone === 'ok' ? '#EAF4EE' : '#FBEDE8' }}>
      <Text size={11} color={tone === 'ok' ? color.success : color.oxblood}>
        {label}
      </Text>
    </View>
  );
}

/** "Paid to" card with the masked account and its status chip (PayoutBank). */
export function BankRow({ account, status, style }: { account: BankAccount; status: StatusChipProps; style?: StyleProp<ViewStyle> }) {
  const name = maskAccount(account.bank, account.last4);
  return (
    <View
      accessible
      accessibilityLabel={`Paid to ${account.bank} account ending ${account.last4.slice(-4)}. ${account.meta}. ${status.label}`}
      style={[{ padding: 16, borderRadius: 16, borderWidth: 1, borderColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }, style]}
    >
      <View style={{ gap: 2, flexShrink: 1 }}>
        <Label color={color.sub}>Paid to</Label>
        <Text size={18}>{name}</Text>
        <Text size={12} color={color.sub}>
          {account.meta}
        </Text>
      </View>
      <StatusChip {...status} />
    </View>
  );
}
