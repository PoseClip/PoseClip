import React, { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import { Screen, ScreenScroll, Press, Icon, Figure, Button, EmptyState, ErrorState } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SectionTabs, StatsBar, LookGrid, LookGridSkeleton, ShareSheet, useListLoad, type LookTileData } from '@/components/profile';

/**
 * Designer profile (design/Designer.dc.html): Maison Verre. Stone hero with the
 * walking figure, verified house, Live now · Following · Storefront, then
 * Collection · Tagged looks · Archive.
 *
 * Share (via ShareSheet): '/NewMessage'. Tagged looks (via LookGrid): '/Main'.
 *
 * Route params (for previewing states, not in the design):
 *   state = loading | empty | error   forces the list state of the current tab.
 */
const TABS = ['Collection', 'Tagged looks', 'Archive'] as const;
type Tab = (typeof TABS)[number];
const ICON = {
  jacket: 'M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z M32 13 L32 44',
  coat: 'M22 4 L32 9 L42 4 L54 12 L52 46 L12 46 L10 12 Z M32 9 L32 46 M26 20 L32 28 L38 20',
  trousers: 'M20 6 H44 L48 44 H38 L32 18 L26 44 H16 Z',
  top: 'M24 6 L28 6 Q32 12 36 6 L40 6 L40 14 Q44 18 44 24 L44 44 L20 44 L20 24 Q20 18 24 14 Z',
};
const PIECES = [
  { icon: ICON.jacket, name: 'Soft-shoulder blazer', looks: 'In 412 looks', price: '$520' },
  { icon: ICON.coat, name: 'Oxblood wool coat', looks: 'In 238 looks', price: '$1,450' },
  { icon: ICON.trousers, name: 'Pleated trouser', looks: 'In 391 looks', price: '$340' },
  { icon: ICON.top, name: 'Fine-gauge knit', looks: 'In 97 looks', price: '$210' },
];
const tone = (j: string, tc: string, p: string, skin: string, bg: string, floor: string) => ({ j, tc, p, skin, bg, floor });
const LOOKS: LookTileData[] = [
  { key: 'd1', tone: tone('#E4DDCD', '#F6F4EE', '#E4DDCD', '#5A3B2B', '#CBCBC7', '#2B2A28'), badge: '@noor.wears', name: 'Look by noor.wears' },
  { key: 'd2', tone: tone('#6E1E24', '#151515', '#1E1E1E', '#D9AE90', '#D6D1C8', '#2B2A28'), badge: '@ava.lune', name: 'Look by ava.lune' },
  { key: 'd3', tone: tone('#E4DDCD', '#1A1A1A', '#1A1A1A', '#8A5A3C', '#EDEDEA', '#E1E1DD'), badge: '@kofi.m', name: 'Look by kofi.m' },
  { key: 'd4', tone: tone('#1A1A1A', '#F6F4EE', '#E4DDCD', '#5A3B2B', '#CBCBC7', '#2B2A28'), badge: '@r.okafor', name: 'Look by r.okafor' },
  { key: 'd5', tone: tone('#BDB6A8', '#2B2B2B', '#8C8478', '#D9AE90', '#CBCBC7', '#2B2A28'), badge: '@jules.k', name: 'Look by jules.k' },
  { key: 'd6', tone: tone('#6E1E24', '#EFEDE6', '#E4DDCD', '#5A3B2B', '#E2E2DE', '#2B2A28'), badge: '@mara.s', name: 'Look by mara.s' },
];
const HERO_H = 360;

export default function DesignerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const [tab, setTab] = useState<Tab>('Collection');
  const [shareOpen, setShareOpen] = useState(false);
  const showLooks = tab === 'Tagged looks';
  const { status, retry } = useListLoad(state === 'empty' ? 0 : showLooks ? LOOKS.length : PIECES.length, state);
  const cellW = (width - 32 - 2) / 2;
  const icon = (n: 'back' | 'message' | 'share' | 'more', label: string, onPress: () => void) => (
    <Press key={n} accessibilityLabel={label} onPress={onPress} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={n} size={20} strokeWidth={1.5} />
    </Press>
  );

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <View style={{ height: HERO_H, backgroundColor: '#D6D1C8', overflow: 'hidden' }}>
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '22%', backgroundColor: color.darkStage }} />
            <Hero style={{ position: 'absolute', top: 94, bottom: 30, left: 150, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
              <Figure angle="Walk" height={HERO_H - 94 - 30} jacket="#6E1E24" shirt="#151515" trouser="#1E1E1E" skin="#D9AE90" shoe="#0E0E0E" />
            </Hero>
            <View style={{ position: 'absolute', top: insets.top, left: 4 }}>{icon('back', 'Back', () => router.navigate('/Main'))}</View>
            <View style={{ position: 'absolute', top: insets.top, right: 4, flexDirection: 'row' }}>
              {icon('message', 'Message Maison Verre', () => router.push('/Chat'))}
              {icon('share', 'Share', () => setShareOpen(true))}
              {icon('more', 'More: report or block', () => router.push('/Report'))}
            </View>
            <View style={{ position: 'absolute', left: 16, top: insets.top + 53, width: 170, gap: 6 }}>
              <Label letterSpacing={1.7}>Designer · Paris</Label>
              <Text size={42} weight={300} lineHeight={0.95} accessibilityRole="header">
                Maison{'\n'}Verre
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Svg width={14} height={14} viewBox="0 0 24 24" accessible={false}>
                  <Circle cx={12} cy={12} r={10} fill={color.oxblood} />
                  <Path d="M7 12l3 3 7-7" fill="none" stroke={color.paper} strokeWidth={2} />
                </Svg>
                <Text size={11}>Verified house</Text>
              </View>
            </View>
            <Label letterSpacing={1.5} color={color.paper} style={{ position: 'absolute', left: 16, bottom: 16 }}>
              Now showing · FW26 runway
            </Label>
          </View>

          <View style={{ paddingTop: 16, paddingHorizontal: 16, gap: 12 }}>
            <Text size={14} lineHeight={1.5} color={color.body}>
              Soft tailoring cut in Italian wool. Founded 2014. Every piece on POSECLIP links back to the look it was worn in.
            </Text>
            <StatsBar
              stats={[
                { value: '214', label: 'Pieces' },
                { value: '1,284', label: 'Tagged looks' },
                { value: '88k', label: 'Followers' },
              ]}
            />
            <View style={{ gap: 8 }}>
              <Button title="Live now · 1,284 watching" variant="oxblood" size="m" href="/LiveNow" style={{ height: 44, borderRadius: 22 }} left={<View accessible={false} style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: color.paper, marginRight: 2 }} />} />
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Button title="Following" variant="outline" size="m" href="/Unfollow" style={{ flex: 2, height: 44, borderRadius: 22 }} right={<Icon name="chevronDown" size={12} strokeWidth={2} />} />
                <Button title="Storefront" size="m" href="/Storefront" style={{ flex: 1, height: 44, borderRadius: 22 }} />
              </View>
            </View>
          </View>

          <SectionTabs tabs={TABS} value={tab} onChange={setTab} accessibilityLabel="Designer sections" style={{ marginTop: 18, marginBottom: 12 }} />

          {status === 'loading' ? (
            <LookGridSkeleton count={showLooks ? 6 : 4} tileHeight={showLooks ? 168 : 150} columns={showLooks ? 3 : 2} padding={showLooks ? 3 : 16} gap={showLooks ? 3 : 1} />
          ) : status === 'error' ? (
            <ErrorState what={showLooks ? 'tagged looks' : 'the collection'} onRetry={retry} style={{ paddingVertical: 40 }} />
          ) : status === 'empty' ? (
            <EmptyState glyph="◻" title={showLooks ? 'No tagged looks yet' : 'Nothing in the collection yet'} body={showLooks ? 'Looks that tag a Maison Verre piece show up here.' : 'Pieces appear here when the house adds them.'} style={{ paddingVertical: 40 }} />
          ) : showLooks ? (
            <LookGrid looks={LOOKS} paddingBottom={28} />
          ) : (
            <View accessibilityLabel="Collection" style={{ marginHorizontal: 16, marginBottom: 28, borderWidth: 1, borderColor: color.ink }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: color.ink }}>
                <Label letterSpacing={1.5} lineHeight={1.3}>
                  Winter{'\n'}collection{'\n'}FW26
                </Label>
                <Label letterSpacing={1.5} lineHeight={1.3} color={color.sub} align="right">
                  Ships in{'\n'}2–4 days
                </Label>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {PIECES.map((p, i) => (
                  <Press
                    key={p.name}
                    pressScale={1}
                    accessibilityLabel={`${p.name}, ${p.looks}, ${p.price}`}
                    onPress={() => router.push('/Product')}
                    style={{ width: cellW, padding: 12, gap: 2, borderRightWidth: i % 2 === 0 ? 1 : 0, borderBottomWidth: i < 2 ? 1 : 0, borderColor: color.ink }}
                  >
                    <Svg width={78} height={58} viewBox="0 0 64 48" accessible={false} style={{ alignSelf: 'center', marginVertical: 8 }}>
                      <Path d={p.icon} fill="none" stroke={color.ink} strokeWidth={1.2} strokeLinejoin="round" />
                    </Svg>
                    <Text size={14} weight={500}>
                      {p.name}
                    </Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Text size={12} color={color.body}>
                        {p.looks}
                      </Text>
                      <Text size={12} weight={500}>
                        {p.price}
                      </Text>
                    </View>
                  </Press>
                ))}
              </View>
            </View>
          )}
        </Rise>
      </ScreenScroll>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share profile" url="https://poseclip.com/@maisonverre" message="Maison Verre on POSECLIP" />
    </Screen>
  );
}
