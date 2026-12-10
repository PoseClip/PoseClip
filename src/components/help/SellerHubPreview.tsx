import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Chip, ChipRow, Header, Icon, BottomBar, Button, Avatar } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { CoachTarget } from './CoachOverlay';

const KPIS = [
  { label: 'Sales', value: formatUSD(12_480_00), delta: '+9% vs prior' },
  { label: 'Orders', value: '38', delta: '+6' },
  { label: 'Tagged looks', value: '214', delta: '+71 new' },
  { label: 'Look → sale', value: '2.9%', delta: '+0.2 pts' },
];
const BARS = [60, 48, 70, 82, 64, 90, 100];
const WEEKS = ['W1', '', 'W2', '', 'W3', '', 'W4'];
const PIECES = [
  { name: 'Square-toe loafer', looks: 'In 214 looks', total: formatUSD(6_825_00), sold: '21 sold', icon: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34' },
  { name: 'Slingback', looks: 'In 88 looks', total: formatUSD(3_120_00), sold: '12 sold', icon: 'M8 34 L20 22 Q30 18 40 26 L56 32 V38 H8 Z M14 30 L24 38' },
  { name: 'Penny loafer', looks: 'In 61 looks', total: formatUSD(2_535_00), sold: '8 sold', icon: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M22 28 H34' },
];
const ORDERS = [
  { title: '#4821 · Square-toe loafer, 38', sub: 'From a look by noor.wears', state: 'To ship', tone: 'ink' as const },
  { title: '#4819 · Slingback, 37', sub: 'From a look by ava.lune', state: 'Shipped', tone: 'outline' as const },
  { title: '#4814 · Penny loafer, 43', sub: 'From a look by kofi.m', state: 'Delivered', tone: 'quiet' as const },
];

/**
 * A still of the Seller hub (design/CoachSeller.dc.html's inert copy of Sellers)
 * for the seller tour to point at. Nothing is tappable; the targets `payouts`,
 * `ship`, `kpis` and `add` are reported to the overlay.
 */
export function SellerHubPreview() {
  const insets = useSafeAreaInsets();
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: color.paper, overflow: 'hidden' }}>
      <Header
        leading="back"
        center="Seller hub"
        right={
          <View style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="comment" size={20} strokeWidth={1.4} />
          </View>
        }
      />
      <View style={{ paddingTop: 2, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar initials="LA" size={48} bg={color.sand} fg={color.ink} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text size={22} weight={300}>
              Lune Atelier
            </Text>
            <Svg width={15} height={15} viewBox="0 0 24 24">
              <Circle cx={12} cy={12} r={10} fill={color.oxblood} />
              <Path d="M7 12l3 3 7-7" fill="none" stroke={color.paper} strokeWidth={2.6} />
            </Svg>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text size={12} color={color.sub}>
              Shoes · Lisbon ·{' '}
            </Text>
            <CoachTarget id="payouts" pad={{ x: 6, y: 5 }} r={8}>
              <Text size={12} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                Payouts every Friday
              </Text>
            </CoachTarget>
          </View>
        </View>
      </View>

      <CoachTarget id="ship" pad={4} r={6} style={{ marginTop: 16, marginHorizontal: 16 }}>
        <View style={{ paddingVertical: 12, paddingHorizontal: 14, borderWidth: 1, borderColor: color.oxblood, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <View style={{ gap: 2 }}>
            <Text size={15} weight={500}>
              2 orders to ship
            </Text>
            <Text size={12} color={color.oxblood}>
              PC-48377 due Dec 3
            </Text>
          </View>
          <Label>Ship ›</Label>
        </View>
      </CoachTarget>

      <ChipRow style={{ paddingTop: 16, paddingHorizontal: 16, columnGap: 6 }}>
        {['7 days', '30 days', '90 days'].map((p) => (
          <Chip key={p} label={p} selected={p === '30 days'} size="s" style={{ height: 34, borderRadius: 17, paddingHorizontal: 14 }} />
        ))}
      </ChipRow>

      <CoachTarget id="kpis" pad={4} r={6} style={{ marginTop: 14, marginHorizontal: 16 }}>
        <View style={{ borderWidth: 1, borderColor: color.ink, flexDirection: 'row', flexWrap: 'wrap' }}>
          {KPIS.map((k, i) => (
            <View key={k.label} style={{ width: '50%', padding: 12, gap: 2, borderRightWidth: i % 2 === 0 ? 1 : 0, borderBottomWidth: i < 2 ? 1 : 0, borderColor: color.ink }}>
              <Label color={color.sub}>{k.label}</Label>
              <Text size={26} weight={300}>
                {k.value}
              </Text>
              <Text size={11} color={color.body}>
                {k.delta}
              </Text>
            </View>
          ))}
        </View>
      </CoachTarget>

      <View style={{ marginTop: 20, marginHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Label>Sales from looks</Label>
          <Label color={color.sub}>30 days</Label>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 120, marginTop: 12, borderBottomWidth: 1, borderBottomColor: color.ink }}>
          {BARS.map((b, i) => (
            <View key={i} style={{ flex: 1, height: `${b}%`, backgroundColor: b === 100 ? color.ink : color.stone }} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 6 }}>
          {WEEKS.map((w, i) => (
            <Text key={i} size={11} color={color.sub} align="center" style={{ flex: 1 }}>
              {w}
            </Text>
          ))}
        </View>
      </View>

      <View style={{ marginTop: 24, marginHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink }}>
          <Label>Top pieces</Label>
          <Label color={color.sub}>Manage</Label>
        </View>
        {PIECES.map((p) => (
          <View key={p.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <View style={{ width: 52, height: 52, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
              <Svg width={40} height={30} viewBox="0 0 64 48">
                <Path d={p.icon} fill="none" stroke={color.ink} strokeWidth={1.4} />
              </Svg>
            </View>
            <View style={{ flex: 1 }}>
              <Text size={15} weight={500}>
                {p.name}
              </Text>
              <Text size={12} color={color.sub}>
                {p.looks}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text size={15}>{p.total}</Text>
              <Text size={11} color={color.sub}>
                {p.sold}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 24, marginHorizontal: 16 }}>
        <Label style={{ paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink }}>Recent orders</Label>
        {ORDERS.map((o) => (
          <View key={o.title} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <View>
              <Text size={14}>{o.title}</Text>
              <Text size={11} color={color.sub}>
                {o.sub}
              </Text>
            </View>
            <View style={{ height: 26, paddingHorizontal: 10, borderRadius: 13, justifyContent: 'center', backgroundColor: o.tone === 'ink' ? color.ink : o.tone === 'quiet' ? color.field : 'transparent', borderWidth: o.tone === 'outline' ? 1 : 0, borderColor: color.lineStrong }}>
              <Label letterSpacing={1} color={o.tone === 'ink' ? color.paper : color.ink}>
                {o.state}
              </Label>
            </View>
          </View>
        ))}
      </View>

      <BottomBar style={{ paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 16) + 10 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Button title="View storefront" variant="outline" size="m" style={{ height: 48, borderRadius: 24 }} />
          </View>
          <CoachTarget id="add" pad={4} r={28} style={{ flex: 1 }}>
            <Button title="+ Add a piece" size="m" style={{ height: 48, borderRadius: 24 }} />
          </CoachTarget>
        </View>
      </BottomBar>
    </View>
  );
}
