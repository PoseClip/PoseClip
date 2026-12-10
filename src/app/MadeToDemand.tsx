import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Chip, ChipRow, Figure, Header, Icon, Press, Screen, ScreenScroll } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { ShareSheet } from '@/components/shop';
import { FadeFooter, FADE_FOOTER_HEIGHT } from '@/components/create';
import { PledgeBar, SizeRunChart, formatClock, useCountdown } from '@/components/storefront';

/**
 * Made to Demand · pre-order (design/MadeToDemand.dc.html).
 * RAE's sample Oxblood wrap coat: a live closing clock, pre-order progress toward 50,
 * a size radio, the size run so far (your pre-order adds to the chosen size) and how it
 * works. "Pre-order size M · hold $340" authorizes once (card held, not charged).
 * Share opens "Share this pre-order" ("Send in a POSECLIP message" → '/NewMessage').
 * Back goes to '/Drops'. No search params.
 */
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const RUN = [5, 11, 13, 6, 2];
const GOAL = 50;
const PRICE_CENTS = 34000;
const HOW = [
  ['1', 'Your card is authorized now, not charged.'],
  ['2', 'If 50 people pre-order by the deadline, everyone is charged and RAE starts production. Ships in about 6 weeks.'],
  ['3', 'If it doesn’t reach 50, the hold is released and nobody pays.'],
];

export default function MadeToDemandScreen() {
  const [size, setSize] = useState('M');
  const [mine, setMine] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const left = useCountdown(3 * 86400 + 4 * 3600 + 12 * 60);
  const count = 37 + (mine ? 1 : 0);
  const price = formatUSD(PRICE_CENTS);

  return (
    <Screen>
      <Header
        backHref="/Drops"
        right={
          <Press accessibilityLabel="Share this pre-order" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="shareUp" size={20} strokeWidth={1.4} />
          </Press>
        }
      />
      <ScreenScroll bottomBar={FADE_FOOTER_HEIGHT + 40}>
        <Hero style={{ marginTop: 6, marginHorizontal: 16, height: 300, borderRadius: 14, backgroundColor: '#D6D1C8', overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end', paddingTop: 16 }}>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '15%', backgroundColor: color.darkStage }} />
          <Figure height={261} jacket="#6E1E24" trouser="#1E1E1E" shirt="#151515" skin="#D9AE90" shoe="#161616" />
          <View style={{ position: 'absolute', top: 10, left: 10, height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.paper, justifyContent: 'center' }}>
            <Label letterSpacing={1.2}>Sample · Made to Demand</Label>
          </View>
        </Hero>
        <Rise style={{ paddingTop: 14, paddingHorizontal: 16, gap: 12 }}>
          <Label letterSpacing={1.4} color={color.sub}>
            RAE · Rae Okafor · Lagos
          </Label>
          <Text size={26} weight={300} lineHeight={1.15} accessibilityRole="header">
            Oxblood wrap coat
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Text size={22}>{price}</Text>
            <Text size={12} color={color.sub}>
              Closes in {formatClock(left)}
            </Text>
          </View>
          <PledgeBar count={count} goal={GOAL} />
          <ChipRow accessibilityLabel="Size">
            {SIZES.map((z) => (
              <Chip key={z} label={z} selected={size === z} onPress={() => setSize(z)} style={{ borderColor: color.ink }} />
            ))}
          </ChipRow>
          <SizeRunChart title="Size run so far · RAE makes exactly this" selected={size} bars={SIZES.map((label, i) => ({ label, n: RUN[i] + (mine && size === label ? 1 : 0) }))} />
          <View>
            {HOW.map(([n, t]) => (
              <View key={n} style={{ flexDirection: 'row', gap: 8, paddingVertical: 10, borderTopWidth: 1, borderTopColor: color.line }}>
                <Text size={13} weight={500} lineHeight={1.45} style={{ width: 26 }}>
                  {n}
                </Text>
                <Text size={13} lineHeight={1.45} style={{ flex: 1 }}>
                  {t}
                </Text>
              </View>
            ))}
          </View>
        </Rise>
      </ScreenScroll>
      <FadeFooter>
        <Button title={mine ? `Pre-ordered ✓ · ${price} held, not charged` : `Pre-order size ${size} · hold ${price}`} onPress={() => setMine(true)} accessibilityState={{ disabled: mine }} />
        <Text size={11} color={color.sub} align="center">
          Cancel any time before it funds.
        </Text>
      </FadeFooter>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share this pre-order" url="https://poseclip.com/d/oxblood-wrap-coat" messageHref="/NewMessage" />
    </Screen>
  );
}
