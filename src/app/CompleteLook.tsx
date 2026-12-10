import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Press, Button, Toast } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { bagActions } from '@/state/bag';
import { formatUSD } from '@/lib/rules/fees';
import { PieceRow, FitRow, Piece } from '@/components/shop';

/**
 * Shop 1b · Complete the look · every piece in your size, one tap (design/CompleteLook.dc.html).
 * Every tagged piece from a look, pre-picked in your size. Untick any, tap a
 * size to cycle it, then add them all in one tap; the creator earns 10% of
 * each sale out of the designer's fee.
 *
 * Search params (optional; defaults are the design's):
 *   creator  creator handle without @   (default ava.lune)
 *   look     look number                (default 12)
 */
const PIECES: (Piece & { defaultSize: number })[] = [
  { id: 'halden-boxy-linen-shirt', brand: 'Halden', name: 'Boxy linen shirt', priceCents: 3800, sellerId: 'halden', sizes: ['S', 'M', 'L'], defaultSize: 1, tone: '#E2E2DE', earnsCommission: true },
  { id: 'arc-pleated-wool-trouser', brand: 'Arc Studio', name: 'Pleated wool trouser', priceCents: 5400, sellerId: 'arc-studio', sizes: ['26', '28', '30'], defaultSize: 1, tone: '#CBCBC7', earnsCommission: true },
  { id: 'lune-square-toe-mule', brand: 'Lune Atelier', name: 'Square-toe mule', priceCents: 4100, sellerId: 'lune-atelier', sizes: ['38', '39', '40'], defaultSize: 0, tone: '#2B2A28', earnsCommission: true },
  { id: 'mv-silk-neck-scarf', brand: 'Maison Verre', name: 'Silk neck scarf', priceCents: 2200, sellerId: 'maison-verre', sizes: ['One size'], defaultSize: 0, tone: '#B79C82', earnsCommission: true },
];
const BAR_H = 14 + 54 + 8 + 44;

export default function CompleteLookScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ creator?: string; look?: string }>();
  const creator = (params.creator || 'ava.lune').replace(/^@/, '');
  const look = params.look || '12';

  const [off, setOff] = useState<Record<string, boolean>>({});
  const [sz, setSz] = useState<Record<string, number>>({});
  const [added, setAdded] = useState(false);

  const on = PIECES.map((p) => !off[p.id]);
  const n = on.filter(Boolean).length;
  const totalCents = PIECES.reduce((a, p, i) => a + (on[i] ? p.priceCents : 0), 0);
  const sizeOf = (p: (typeof PIECES)[number]) => p.sizes[sz[p.id] ?? p.defaultSize];

  const add = () => {
    if (n === 0) return;
    PIECES.forEach((p, i) => {
      if (on[i]) bagActions.add({ pieceId: p.id, brand: p.brand, name: p.name, priceCents: p.priceCents, size: sizeOf(p), sellerId: p.sellerId, attributedCreator: creator });
    });
    setAdded(true);
  };
  const cta = added ? 'Added to bag ✓' : n ? `Add ${n} pieces · ${formatUSD(totalCents)}` : 'Pick at least one piece';

  return (
    <Screen>
      <ScreenScroll bottomBar={BAR_H + Math.max(insets.bottom, 16)}>
        <Rise>
          <Header backHref="/Look" />
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <Text size={34} weight={300} lineHeight={1.05} accessibilityRole="header" style={{ flexShrink: 1 }}>
              Complete the look
            </Text>
            <Label letterSpacing={1.4} color={color.sub} accessibilityLiveRegion="polite">
              {n} pieces
            </Label>
          </View>
          <View style={{ marginTop: 14, marginHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View accessible={false} style={{ width: 64, height: 80, backgroundColor: '#D6D1C8' }} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text size={15}>
                @{creator} · Look {look}
              </Text>
              <FitRow height="5′6″" size="28" fit="true to size" tense="wore" textSize={12} color={color.sub} />
              <Text size={12} color={color.sub}>
                Each piece is picked in your size. Tap a size to change it.
              </Text>
            </View>
          </View>
          <View accessibilityRole="list" style={{ marginTop: 14, paddingHorizontal: 16 }}>
            {PIECES.map((p, i) => (
              <PieceRow
                key={p.id}
                piece={p}
                size={sizeOf(p)}
                included={on[i]}
                onToggle={() => {
                  setOff((o) => ({ ...o, [p.id]: on[i] }));
                  setAdded(false);
                }}
                onSize={
                  p.sizes.length > 1
                    ? () => {
                        setSz((s) => ({ ...s, [p.id]: ((s[p.id] ?? p.defaultSize) + 1) % p.sizes.length }));
                        setAdded(false);
                      }
                    : undefined
                }
              />
            ))}
          </View>
          <View style={{ marginTop: 18, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: color.surface }}>
            <Text size={13} lineHeight={1.45} color={color.body}>
              Each piece ships from its designer, with that designer’s return policy. @{creator} earns 10% on every piece you buy from this look, out of the designer’s fee, never added to your price.
            </Text>
          </View>
          <Text size={11} lineHeight={1.5} color={color.sub} style={{ marginTop: 12, marginHorizontal: 16 }}>
            Fit, size and color can still vary. Fit matches, size picks and reviews are a guide, not a guarantee, and colors on screen may look different in person. Prices are set by each seller and can change until you check out. POSECLIP isn’t responsible for how a piece fits or looks; returns follow the seller’s policy, and your rights under consumer law aren’t affected.
          </Text>
        </Rise>
      </ScreenScroll>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 14, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 16), backgroundColor: color.paper }}>
        <Button title={cta} haptic="light" accessibilityState={{ disabled: n === 0 }} onPress={add} style={{ height: 54, borderRadius: 27, backgroundColor: n === 0 ? color.lineStrong : color.ink }} />
        <Press accessibilityRole="link" onPress={() => router.push('/Bag')} style={{ marginTop: 8, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Text size={12} color={color.sub} align="center" style={{ textDecorationLine: 'underline' }}>
            {added ? 'Go to bag' : 'One tap, every piece in your size'}
          </Text>
        </Press>
      </View>
      {added ? <Toast message={`${n} ${n === 1 ? 'piece' : 'pieces'} added to your bag`} actionLabel="Go to bag" onAction={() => router.push('/Bag')} bottom={BAR_H + Math.max(insets.bottom, 16) + 12} /> : null}
    </Screen>
  );
}
