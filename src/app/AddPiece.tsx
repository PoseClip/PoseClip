import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { BottomBar, Button, Chip, ChipRow, Field, Header, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Segmented } from '@/components/settings';
import { FeePreview, PhotoPicker, PickedPhoto } from '@/components/storefront';

/**
 * Add a piece (design/AddPiece.dc.html).
 * Photos (up to 6, the phone's own picker, first is the cover), name, brand, designer,
 * price and stock, a live fee preview from src/lib/rules/fees.ts (FeePreview; its
 * "10% of it" link opens '/CreatorCommission'), EU sizes (multi-select), status
 * Live now / Coming soon (Coming soon adds the release date) and a fit note.
 * "Publish piece" / "Schedule drop" goes to '/Storefront'. Back goes to '/SellerSetup'.
 * No search params.
 */
const SIZES = ['36', '37', '38', '39', '40', '41'];
const BAR_H = 54;

export default function AddPieceScreen() {
  const router = useRouter();
  const [photos, setPhotos] = useState<PickedPhoto[]>([{ tone: color.stone }, { tone: '#D6D1C8' }]);
  const [name, setName] = useState('Square-toe loafer');
  const [brand, setBrand] = useState('Lune Atelier');
  const [designer, setDesigner] = useState('Lune Atelier studio');
  const [price, setPrice] = useState('325');
  const [stock, setStock] = useState('18');
  const [sizes, setSizes] = useState<string[]>(['37', '38', '39']);
  const [soon, setSoon] = useState(false);
  const [release, setRelease] = useState('March 14, 2027 · 10:00 AM');
  const [fit, setFit] = useState('Runs true to size. Soft heel, no break-in needed.');

  const parsed = Number.parseFloat(price.replace(/[^0-9.]/g, ''));
  const priceCents = Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed * 100) : 0;
  const flip = (z: string) => setSizes((s) => (s.includes(z) ? s.filter((x) => x !== z) : [...s, z]));

  return (
    <Screen>
      <Header backHref="/SellerSetup" />
      <ScreenScroll form bottomBar={BAR_H + 12}>
        <Rise>
          <ScreenTitle title="Add a piece" />
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 18 }}>
            <PhotoPicker photos={photos} onChange={setPhotos} />
            <Field label="Name" value={name} onChangeText={setName} returnKeyType="next" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 18 }}>
              <Field label="Brand" value={brand} onChangeText={setBrand} containerStyle={{ flexBasis: '45%', flexGrow: 1 }} />
              <Field label="Designer" value={designer} onChangeText={setDesigner} containerStyle={{ flexBasis: '45%', flexGrow: 1 }} />
              <Field label="Price (USD)" value={price} onChangeText={setPrice} keyboardType="decimal-pad" containerStyle={{ flexBasis: '45%', flexGrow: 1 }} />
              <Field label="Stock" value={stock} onChangeText={(t) => setStock(t.replace(/[^0-9]/g, ''))} keyboardType="number-pad" containerStyle={{ flexBasis: '45%', flexGrow: 1 }} />
            </View>
            <FeePreview priceCents={priceCents} />
            <View style={{ gap: 10 }}>
              <Label letterSpacing={1.4} color={color.sub}>
                Sizes (EU)
              </Label>
              <ChipRow accessibilityLabel="Sizes (EU)" role="list">
                {SIZES.map((z) => {
                  const on = sizes.includes(z);
                  return <Chip key={z} label={z} role="checkbox" selected={on} onPress={() => flip(z)} style={{ width: 52, height: 40, borderRadius: 20, borderColor: color.ink }} />;
                })}
              </ChipRow>
            </View>
            <View style={{ gap: 10 }}>
              <Label letterSpacing={1.4} color={color.sub}>
                Status
              </Label>
              <Segmented options={['Live now', 'Coming soon']} value={soon ? 1 : 0} onChange={(k) => setSoon(k === 1)} accessibilityLabel="Status" />
              {soon ? (
                <View style={{ marginTop: 6, gap: 2 }}>
                  <Field label="Release date" value={release} onChangeText={setRelease} />
                  <Text size={12}>Followers can tap Notify me. We alert them when it drops.</Text>
                </View>
              ) : null}
            </View>
            <Field label="Fit note" value={fit} onChangeText={setFit} containerStyle={{ paddingBottom: 24 }} />
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        <Button title={soon ? 'Schedule drop' : 'Publish piece'} onPress={() => router.push('/Storefront')} style={{ height: BAR_H, borderRadius: 27 }} />
      </BottomBar>
    </Screen>
  );
}
