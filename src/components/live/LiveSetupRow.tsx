import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** A 22 pt rounded checkbox: ink fill with ✓ when on, gray outline when off. */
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

/** GoLive's "Pieces to show" row: tone swatch, name, price · stock, checkbox. */
export function PieceCheckRow({ name, meta, tone, on, onToggle }: { name: string; meta: string; tone: string; on: boolean; onToggle: () => void }) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={`${name}, ${meta}`}
      accessibilityState={{ checked: on }}
      pressScale={1}
      onPress={onToggle}
      style={{ minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}
    >
      <View accessible={false} style={{ width: 36, height: 46, borderRadius: 6, backgroundColor: tone }} />
      <View style={{ flex: 1 }}>
        <Text size={14}>{name}</Text>
        <Text size={12} color={color.sub}>
          {meta}
        </Text>
      </View>
      <CheckBox on={on} />
    </Press>
  );
}

/** A 36 pt sand monogram, as the co-host avatar. */
export function Monogram({ initials, size = 36 }: { initials: string; size?: number }) {
  return (
    <View accessible={false} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color.sand, alignItems: 'center', justifyContent: 'center' }}>
      <Text size={12}>{initials}</Text>
    </View>
  );
}

export interface CoHostRowProps {
  handle: string;
  initials: string;
  note: string;
  actionLabel: string;
  onAction: () => void;
  style?: StyleProp<ViewStyle>;
}

/** GoLive's co-host row: monogram, @handle, status note, and an outline Invite/Cancel pill. */
export function CoHostRow({ handle, initials, note, actionLabel, onAction, style }: CoHostRowProps) {
  return (
    <View style={[{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }, style]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
        <Monogram initials={initials} />
        <View style={{ flex: 1 }}>
          <Text size={15}>{handle}</Text>
          <Text size={12} color={color.sub} accessibilityLiveRegion="polite">
            {note}
          </Text>
        </View>
      </View>
      <Press accessibilityLabel={`${actionLabel} ${handle}`} onPress={onAction} style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, borderWidth: 1, borderColor: color.ink, backgroundColor: color.paper, alignItems: 'center', justifyContent: 'center' }}>
        <Text size={12}>{actionLabel}</Text>
      </Press>
    </View>
  );
}

/** AngleProofBrief's piece row: a 52 pt bordered card, "✓ Included" or "Add". */
export function BriefPieceRow({ name, on, onToggle }: { name: string; on: boolean; onToggle: () => void }) {
  return (
    <Press
      accessibilityRole="checkbox"
      accessibilityLabel={name}
      accessibilityState={{ checked: on }}
      onPress={onToggle}
      style={{ minHeight: 52, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: on ? color.ink : color.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
    >
      <Text size={14} style={{ flex: 1 }}>
        {name}
      </Text>
      <Text size={12} color={color.sub}>
        {on ? '✓ Included' : 'Add'}
      </Text>
    </Press>
  );
}
