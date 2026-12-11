import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Screen, Press, Icon, Figure } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { bagActions } from '@/state/bag';
import { formatUSD } from '@/lib/rules/fees';
import { ShareSheet } from '@/components/shop';

/**
 * Shop 4 · Video review (design/ReviewVideo.dc.html).
 * mara.s's 32-second review of the Soft-shoulder blazer plays over the stone
 * stage: the figure turns Front → 3/4 → Back → Walk every 8 s with her caption
 * for each angle. Progress bar, play/pause, stars and fit pills, a Helpful toggle
 * (48 → 49), Share review (share sheet → /NewMessage), Prev review (back to
 * /Product) / Next review (replaces with the next clip), and the buy pin:
 * Maison Verre · Soft-shoulder blazer · $520 · Add · S → /Bag.
 *
 * Search params (optional):
 *   i   1–24   which video review this is ("Video review i of 24"; default 1)
 */
const PIECE = { id: 'mv-soft-shoulder-blazer', brand: 'Maison Verre', name: 'Soft-shoulder blazer', priceCents: 52000, sellerId: 'maison-verre', attributedCreator: 'mara.s' } as const;
const SIZE = 'S';
const TOTAL = 32;
const COUNT = 24;
const TICK_MS = 250;
const SEQ = [
  { angle: 'Front', cap: 'Ordered my usual S. The shoulder is soft, no padding at all.' },
  { angle: '3/4', cap: 'From the side it drapes, it doesn’t box out.' },
  { angle: 'Back', cap: 'Back view — clean, no pulling across the shoulders.' },
  { angle: 'Walk', cap: 'Moves well. Heavier wool than it looks in photos.' },
] as const;

export default function ReviewVideoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ i?: string }>();
  const index = Math.min(COUNT, Math.max(1, Number(params.i) || 1));

  const [sec, setSec] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [help, setHelp] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setSec((s) => (s + TICK_MS / 1000) % TOTAL), TICK_MS);
    return () => clearInterval(t);
  }, [playing]);

  const k = Math.floor(sec / (TOTAL / SEQ.length)) % SEQ.length;
  const F = SEQ[k];
  const whole = Math.floor(sec);
  const time = `0:${String(whole).padStart(2, '0')} / 0:${TOTAL}`;
  const helpCount = help ? 49 : 48;

  const bottom = Math.max(insets.bottom, 34);
  const goProduct = () => (router.canGoBack() ? router.back() : router.navigate('/Product'));
  const nextReview = () => router.replace(index >= COUNT ? '/ReviewVideo' : `/ReviewVideo?i=${index + 1}`);
  const addToBag = () => {
    bagActions.add({ ...PIECE, pieceId: PIECE.id, size: SIZE });
    router.push('/Bag');
  };

  return (
    <Screen background={color.stone}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '32%', backgroundColor: color.darkStage }} />

      <Hero style={{ position: 'absolute', top: 190, bottom: 250, left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
        <FigureFill angle={F.angle} />
      </Hero>

      {/* Header: progress bar, close, reviewer, time, play/pause */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top, paddingHorizontal: 12, gap: 8 }}>
        <View accessible accessibilityRole="progressbar" accessibilityLabel="Review progress" accessibilityValue={{ min: 0, max: TOTAL, now: whole }} style={{ height: 2, backgroundColor: 'rgba(26,26,26,.2)' }}>
          <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.round((sec / TOTAL) * 100)}%`, backgroundColor: color.ink }} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Press accessibilityLabel="Close review" onPress={goProduct} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" size={18} color={color.ink} strokeWidth={1.6} />
          </Press>
          <View accessible={false} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: color.sand, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={12}>MS</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text size={14} weight={500}>
              mara.s · Verified buyer
            </Text>
            <Text size={11} color="#3F3F3C">
              Video review {index} of {COUNT} · {time}
            </Text>
          </View>
          <Press accessibilityLabel={playing ? 'Pause' : 'Play'} onPress={() => setPlaying((p) => !p)} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={14} height={14} viewBox="0 0 24 24" aria-hidden>
              <Path d={playing ? 'M5 4h5v16H5z M14 4h5v16h-5z' : 'M6 4l14 8-14 8z'} fill={color.ink} />
            </Svg>
          </Press>
        </View>
      </View>

      {/* Stars and fit pills */}
      <Rise style={{ position: 'absolute', left: 16, top: 160, gap: 8 }}>
        <Text size={16} letterSpacing={2} accessibilityRole="image" accessibilityLabel="5 out of 5 stars">
          ★★★★★
        </Text>
        <View style={{ gap: 4, alignItems: 'flex-start' }}>
          <FitPill dark>True to size</FitPill>
          <FitPill>Wears S · 5′8″</FitPill>
          <FitPill>{`${F.angle} view`}</FitPill>
        </View>
      </Rise>

      {/* Right rail: helpful, share */}
      <View style={{ position: 'absolute', right: 8, top: 330, alignItems: 'center', gap: 4 }}>
        <Press accessibilityLabel="Helpful" accessibilityState={{ selected: help }} haptic="selection" onPress={() => setHelp((h) => !h)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={24} height={24} viewBox="0 0 24 24" aria-hidden>
            <Path d="M7 10v10H4V10z M7 10l4-7a2 2 0 013 2l-1 5h6a2 2 0 012 2l-2 7a2 2 0 01-2 1H7" fill={help ? color.ink : 'none'} stroke={color.ink} strokeWidth={1.4} />
          </Svg>
        </Press>
        <Text size={11} style={{ marginTop: -6 }} accessibilityLiveRegion="polite">
          {helpCount}
        </Text>
        <Press accessibilityLabel="Share review" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="share" size={22} color={color.ink} strokeWidth={1.4} />
        </Press>
      </View>

      {/* Caption */}
      <View accessibilityLiveRegion="polite" style={{ position: 'absolute', left: 20, right: 20, bottom: bottom + 176, alignItems: 'center' }}>
        {/* The highlight hugs each wrapped line, like the design's inline span (box-decoration-break: clone). */}
        <Text size={16} lineHeight={1.4} color={color.paper} align="center">
          <Text size={16} lineHeight={1.4} color={color.paper} style={{ backgroundColor: 'rgba(17,17,17,.7)' }}>
            {`\u2002${F.cap}\u2002`}
          </Text>
        </Text>
      </View>

      {/* Prev / Next */}
      <View style={{ position: 'absolute', left: 12, right: 12, bottom: bottom + 74, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Press accessibilityRole="link" onPress={goProduct} style={{ height: 40, paddingHorizontal: 12, justifyContent: 'center' }}>
          <Label letterSpacing={1.8} color={color.paper}>
            ‹ Prev review
          </Label>
        </Press>
        <Press accessibilityRole="link" onPress={nextReview} style={{ height: 40, paddingHorizontal: 12, justifyContent: 'center' }}>
          <Label letterSpacing={1.8} color={color.paper}>
            Next review ›
          </Label>
        </Press>
      </View>

      {/* Buy pin */}
      <View
        accessibilityLabel={`${PIECE.brand}, ${PIECE.name}, ${formatUSD(PIECE.priceCents)}`}
        style={{ position: 'absolute', left: 12, right: 12, bottom, height: 64, borderRadius: 32, backgroundColor: color.paper, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 10, paddingRight: 8, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 30, shadowOffset: { width: 0, height: 10 }, elevation: 8 }}
      >
        <View accessible={false} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={30} height={23} viewBox="0 0 64 48" aria-hidden>
            <Path d="M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z M32 13 L32 44" fill="none" stroke={color.ink} strokeWidth={1.6} />
          </Svg>
        </View>
        <View style={{ flex: 1 }} accessible={false}>
          <Label color={color.sub}>{PIECE.brand}</Label>
          <Text size={14}>
            {PIECE.name} · {formatUSD(PIECE.priceCents)}
          </Text>
        </View>
        <Press accessibilityLabel={`Add to bag, size ${SIZE}`} haptic="light" onPress={addToBag} style={{ height: 48, paddingHorizontal: 16, borderRadius: 24, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
          <Label color={color.paper}>Add · {SIZE}</Label>
        </Press>
      </View>

      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share review" url="https://poseclip.com/r/soft-shoulder-blazer/mara-s" messageHref="/NewMessage" />
    </Screen>
  );
}

/** 26 pt pill: ink on the fit verdict, translucent white on the rest. */
function FitPill({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <View style={{ height: 26, paddingHorizontal: 10, borderRadius: 13, backgroundColor: dark ? color.ink : 'rgba(255,255,255,.8)', justifyContent: 'center' }}>
      <Text size={11} color={dark ? color.paper : color.ink}>
        {children}
      </Text>
    </View>
  );
}

/** The figure sized to the stage it stands in. */
function FigureFill({ angle }: { angle: (typeof SEQ)[number]['angle'] }) {
  const [h, setH] = useState(0);
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 ? <Figure angle={angle} height={h} trouser="#2E2E2C" /> : null}
    </View>
  );
}
