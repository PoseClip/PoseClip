import React, { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Screen, ScreenScroll, Header, ScreenTitle, BottomBar, Press, Chip, ChipRow, Figure, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD, RESALE_FEE, round } from '@/lib/rules/fees';
import { RoundStep, PayButton, ORDER_48213 } from '@/components/orders';

/**
 * Shop 5d · Resell (design/Resell.dc.html).
 * List a bought piece with its original Angle Proof clips (Front, Side, Back, Walk; each
 * can be left out), the condition, a price stepped by $20 between $40 and the paid $520,
 * and the split: buyer pays, the 10% resale fee (RESALE_FEE), what you get. "List for $360"
 * becomes "Listed ✓ with original clips". Your own photos can be added to the clip strip
 * through the phone's photo picker (an addition to the design, see the report). No search params.
 */
const CLIPS = [
  { t: 'Front', angle: 'Front' },
  { t: 'Side', angle: 'Side' },
  { t: 'Back', angle: 'Back' },
  { t: 'Walk', angle: 'Walk' },
] as const;
const CONDITIONS = ['New with tags', 'Like new', 'Worn, good'];
const STEP_CENTS = 2000;
const MIN_CENTS = 4000;

export default function ResellScreen() {
  const order = ORDER_48213;
  const piece = order.lines[0];
  const [priceCents, setPriceCents] = useState(36000);
  const [cond, setCond] = useState('Like new');
  const [clips, setClips] = useState<boolean[]>(CLIPS.map(() => true));
  const [photos, setPhotos] = useState<string[]>([]);
  const [listed, setListed] = useState(false);

  const feeCents = round(priceCents * RESALE_FEE);
  const money = (c: number) => formatUSD(c, { cents: true });
  const setPrice = (next: number) => {
    setPriceCents(Math.min(piece.priceCents, Math.max(MIN_CENTS, next)));
    setListed(false);
  };

  const addPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.9, selectionLimit: 4, allowsMultipleSelection: true }).catch(() => null);
    if (!res || res.canceled) return;
    setPhotos((p) => [...p, ...res.assets.map((a) => a.uri)].slice(0, 4));
  };

  return (
    <Screen>
      <Header backHref="/Orders" />
      <ScreenScroll bottomBar={100}>
        <Rise>
          <ScreenTitle title="Resell" right={<Label color={color.sub}>{order.number}</Label>} />
          <View style={{ padding: 16, gap: 16 }}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <View accessible={false} style={{ width: 90, height: 110, borderRadius: 10, backgroundColor: color.stone, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden', paddingTop: 8 }}>
                <Figure angle="Front" height={94} />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Label color={color.sub}>{order.seller}</Label>
                <Text size={17} weight={500}>
                  {piece.name}
                </Text>
                <Text size={13} color={color.sub}>
                  {piece.variant} · bought Oct 2026 for {formatUSD(piece.priceCents)}
                </Text>
              </View>
            </View>

            <View style={{ gap: 8 }}>
              <Label color={color.sub}>Original clips go with your listing</Label>
              <ScrollView horizontal showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }} accessibilityRole="list">
                {CLIPS.map((c, i) => (
                  <Press
                    key={c.t}
                    accessibilityRole="checkbox"
                    accessibilityLabel={`${c.t} clip`}
                    accessibilityState={{ checked: clips[i] }}
                    pressScale={0.97}
                    onPress={() => setClips((v) => v.map((on, j) => (j === i ? !on : on)))}
                    style={{ width: 74, height: 110, borderRadius: 10, borderWidth: 2, borderColor: clips[i] ? color.ink : 'transparent', backgroundColor: color.stone, overflow: 'hidden' }}
                  >
                    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '16%', backgroundColor: color.darkStage }} />
                    <View style={{ position: 'absolute', top: 8, bottom: 4, left: 0, right: 0, alignItems: 'center' }}>
                      <Figure angle={c.angle} height={94} />
                    </View>
                    <Label letterSpacing={1} color={color.paper} style={{ position: 'absolute', left: 4, bottom: 4 }}>
                      {c.t}
                    </Label>
                  </Press>
                ))}
                {photos.map((uri) => (
                  <View key={uri} style={{ width: 74, height: 110, borderRadius: 10, borderWidth: 2, borderColor: color.ink, overflow: 'hidden' }}>
                    <Image source={{ uri }} style={{ width: '100%', height: '100%' }} accessibilityIgnoresInvertColors accessibilityLabel="Your photo" />
                  </View>
                ))}
                {photos.length < 4 ? (
                  <Press accessibilityLabel="Add a photo" pressScale={0.97} onPress={addPhoto} style={{ width: 74, height: 110, borderRadius: 10, borderWidth: 1, borderStyle: 'dashed', borderColor: color.lineStrong, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <Icon name="plus" size={18} color={color.sub} />
                    <Label letterSpacing={1} color={color.sub}>
                      Photo
                    </Label>
                  </Press>
                ) : null}
              </ScrollView>
              <Text size={12} lineHeight={1.5} color={color.sub}>
                From @noor.wears’s Angle Proof look. Buyers see exactly how it’s made and how it fits, from the day it was new. @noor.wears is credited.
              </Text>
            </View>

            <View style={{ gap: 8 }}>
              <Label color={color.sub}>Condition</Label>
              <ChipRow accessibilityLabel="Condition">
                {CONDITIONS.map((c) => (
                  <Chip key={c} label={c} selected={cond === c} onPress={() => setCond(c)} />
                ))}
              </ChipRow>
            </View>

            <View style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: color.line, paddingBottom: 8 }}>
              <View accessible accessibilityLabel={`Your price, ${formatUSD(priceCents)}`} accessibilityLiveRegion="polite">
                <Label color={color.sub}>Your price</Label>
                <Text size={26} weight={300}>
                  {formatUSD(priceCents)}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <RoundStep kind="minus" accessibilityLabel="Lower price" onPress={() => setPrice(priceCents - STEP_CENTS)} disabled={priceCents <= MIN_CENTS} />
                <RoundStep kind="plus" accessibilityLabel="Raise price" onPress={() => setPrice(priceCents + STEP_CENTS)} disabled={priceCents >= piece.priceCents} />
              </View>
            </View>

            <View accessible accessibilityLabel={`Buyer pays ${money(priceCents)}. Resale fee ${Math.round(RESALE_FEE * 100)} percent, ${money(feeCents)}. You get ${money(priceCents - feeCents)}.`} style={{ padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 8 }}>
              <SumRow k="Buyer pays" v={money(priceCents)} />
              <SumRow k={`Resale fee (${Math.round(RESALE_FEE * 100)}%)`} v={`−${money(feeCents)}`} />
              <SumRow k="You get" v={money(priceCents - feeCents)} bold />
            </View>
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar line={false} style={{ paddingTop: 14 }}>
        <PayButton label={listed ? 'Listed ✓ with original clips' : `List for ${formatUSD(priceCents)}`} height={52} onPress={() => setListed(true)} />
      </BottomBar>
    </Screen>
  );
}

function SumRow({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text size={14} weight={bold ? 600 : 400}>
        {k}
      </Text>
      <Text size={14} weight={bold ? 600 : 400}>
        {v}
      </Text>
    </View>
  );
}
