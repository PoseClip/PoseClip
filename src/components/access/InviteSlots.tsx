import React, { useState } from 'react';
import { StyleProp, TextInput, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { INVITES_PER_USER } from '@/lib/rules/account';
import { accessGreen, isContact, monoFamily } from './shared';

const SLOT_INDEXES = Array.from({ length: INVITES_PER_USER }, (_, i) => i);

export interface InviteSlotsState {
  /** Typed email or phone per slot. */
  values: string[];
  /** Whether each slot's invite has been sent. */
  sent: boolean[];
  /** Unsent slots. */
  left: number;
  change: (i: number, v: string) => void;
  /** Marks a slot sent. Returns false when it can't be (locked, already sent, bad contact). */
  send: (i: number) => boolean;
  canSend: (i: number) => boolean;
}

/** The 4 invite slots' state, shared by Waitlist and Invites. Locked while `open` is false. */
export function useInviteSlots(open: boolean): InviteSlotsState {
  const [values, setValues] = useState<string[]>(() => SLOT_INDEXES.map(() => ''));
  const [sent, setSent] = useState<boolean[]>(() => SLOT_INDEXES.map(() => false));
  const canSend = (i: number) => open && !sent[i] && isContact(values[i]);
  return {
    values,
    sent,
    left: sent.filter((x) => !x).length,
    canSend,
    change: (i, v) => {
      if (!open || sent[i]) return;
      setValues((s) => s.map((x, j) => (j === i ? v : x)));
    },
    send: (i) => {
      if (!canSend(i)) return false;
      setSent((s) => s.map((x, j) => (j === i ? true : x)));
      return true;
    },
  };
}

export interface InviteSlotsProps {
  open: boolean;
  slots: InviteSlotsState;
  onSend?: (i: number) => void;
  /** Invites screen: the one-time code shown under a sent slot, e.g. "PC-R-8F2K". */
  codes?: (string | null)[];
  onCopyCode?: (code: string) => void;
  onShareCode?: (code: string) => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * The invite list from Waitlist/Invites: "01 · Email or phone · Send" rows, 60 pt tall,
 * hairline below. Locked slots read "Locked until your spot opens" and can't be edited.
 */
export function InviteSlots({ open, slots, onSend, codes, onCopyCode, onShareCode, style }: InviteSlotsProps) {
  return (
    <View accessibilityRole="list" style={style}>
      {SLOT_INDEXES.map((i) => {
        const done = slots.sent[i];
        const can = slots.canSend(i);
        const editable = open && !done;
        const code = codes?.[i] ?? null;
        return (
          <View key={i}>
            <View style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <Text size={13} color={color.sub} style={{ width: 28 }} accessible={false}>
                {`0${i + 1}`}
              </Text>
              <TextInput
                accessibilityLabel={`Invite ${i + 1}`}
                accessibilityState={{ disabled: !editable }}
                value={slots.values[i]}
                onChangeText={(v) => slots.change(i, v)}
                editable={editable}
                placeholder={open ? 'Email or phone' : 'Locked until your spot opens'}
                placeholderTextColor={color.placeholder}
                selectionColor={color.oxblood}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="send"
                onSubmitEditing={() => {
                  if (slots.send(i)) onSend?.(i);
                }}
                style={{ flex: 1, minWidth: 0, height: 44, padding: 0, fontFamily: font.regular, fontSize: 15, color: color.ink }}
              />
              <Press
                accessibilityLabel={done ? `Invite ${i + 1} sent` : `Send invite ${i + 1}`}
                accessibilityState={{ disabled: !can }}
                // Not `disabled`: Press would dim it, and the design draws Sent in full green and idle Send as a gray outline.
                onPress={() => {
                  if (slots.send(i)) onSend?.(i);
                }}
                style={{
                  minWidth: 64,
                  height: 34,
                  paddingHorizontal: 12,
                  borderRadius: 17,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: done || can ? 0 : 1,
                  borderColor: color.lineStrong,
                  backgroundColor: can ? color.ink : 'transparent',
                }}
              >
                <Label color={done ? accessGreen : can ? color.paper : '#8A8A85'}>{done ? 'Sent' : 'Send'}</Label>
              </Press>
            </View>
            {codes ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 40, paddingBottom: code ? 8 : 0, minHeight: code ? 24 : 0, gap: 12 }}>
                {code ? (
                  <>
                    <Press
                      accessibilityRole="button"
                      accessibilityLabel={`Copy code ${code}`}
                      accessibilityHint="Copies the code to the clipboard"
                      pressScale={0.99}
                      onPress={() => onCopyCode?.(code)}
                      style={{ flex: 1, minHeight: 24, justifyContent: 'center' }}
                    >
                      <Text size={12} color={accessGreen} style={{ fontFamily: monoFamily }}>
                        {`Code ${code} · works once`}
                      </Text>
                    </Press>
                    {onShareCode ? (
                      <Press accessibilityLabel={`Share code ${code}`} onPress={() => onShareCode(code)} style={{ minHeight: 24, justifyContent: 'center' }}>
                        <Label letterSpacing={1.2} color={color.sub}>
                          Share
                        </Label>
                      </Press>
                    ) : null}
                  </>
                ) : null}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
