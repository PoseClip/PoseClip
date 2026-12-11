import React, { useState } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Press, Chip } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Stage, SmallPill } from '@/components/discover';

/**
 * Wearing it to… · occasion, city, weather (design/Occasion.dc.html).
 * Pick an occasion, see the city and that day's weather, a sponsored guide when a
 * brand presents one ("Presented by"), and looks people wore to the same thing.
 *
 * Search params (design state, for previewing):
 *   occasion — 'Wedding guest' | 'Interview' | 'First date' | 'Art Basel' (default 'Art Basel')
 *   city     — 'New York' | 'Miami' | 'London' (default 'Miami')
 *   e.g. /Occasion?occasion=Wedding%20guest&city=London
 */
type LookRow = [name: string, j: string, tc: string, p: string, skin: string, by: string, wore: string];
const LOOKS: Record<string, LookRow[]> = {
  'Wedding guest': [
    ['Bias silk slip, wrap', '#6E1E24', '#6E1E24', '#6E1E24', '#D9AE90', 'ava.lune', 'Wore it in Napa'],
    ['Cream suit, soft tie', '#E4DDCD', '#F6F4EE', '#E4DDCD', '#5A3B2B', 'noor.wears', 'Garden ceremony'],
    ['Long knit, low heel', '#BDB6A8', '#2B2B2B', '#8C8478', '#D9AE90', 'jules.k', 'Barn wedding'],
    ['Black column', '#1A1A1A', '#F6F4EE', '#1A1A1A', '#8A5A3C', 'kofi.m', 'Evening, indoors'],
  ],
  Interview: [
    ['Navy blazer, crisp shirt', '#2A3346', '#F6F4EE', '#2A3346', '#5A3B2B', 'r.okafor', 'Law firm, final round'],
    ['Soft-shoulder blazer', '#E4DDCD', '#F6F4EE', '#E4DDCD', '#5A3B2B', 'noor.wears', 'Design studio'],
    ['Knit polo, pleats', '#8C8478', '#2B2B2B', '#1A1A1A', '#D9AE90', 'mara.s', 'Tech, video call'],
    ['Charcoal suit', '#3E3E3A', '#F6F4EE', '#3E3E3A', '#8A5A3C', 'kofi.m', 'Bank, in person'],
  ],
  'First date': [
    ['Leather jacket, tee', '#1A1A1A', '#F6F4EE', '#2A3346', '#D9AE90', 'jules.k', 'Wine bar'],
    ['Oxblood knit', '#6E1E24', '#151515', '#1E1E1E', '#5A3B2B', 'ava.lune', 'Dinner'],
    ['Cream overshirt', '#E4DDCD', '#2B2B2B', '#8C8478', '#8A5A3C', 'kofi.m', 'Gallery walk'],
    ['Slip skirt, cardigan', '#BDB6A8', '#F6F4EE', '#6E1E24', '#D9AE90', 'mara.s', 'Coffee, daytime'],
  ],
  'Art Basel': [
    ['Sculptural white coat', '#F6F4EE', '#1A1A1A', '#1A1A1A', '#5A3B2B', 'noor.wears', 'Miami Beach, preview day'],
    ['Printed silk set', '#8E2A22', '#E8957A', '#8E2A22', '#D9AE90', 'ava.lune', 'Design District'],
    ['Linen suit, loafers', '#D6D1C8', '#F6F4EE', '#D6D1C8', '#8A5A3C', 'kofi.m', 'Booth hopping'],
    ['Black sheer layer', '#1A1A1A', '#3E3E3A', '#1A1A1A', '#D9AE90', 'jules.k', 'Evening party'],
  ],
};
const OCCASIONS = Object.keys(LOOKS);
const CITIES: [city: string, day: string, wx: string][] = [
  ['New York', 'Sat, Dec 12', '38°F · cold and clear, bring a coat'],
  ['Miami', 'Fri, Dec 4', '79°F · humid, light layers'],
  ['London', 'Sat, Dec 19', '45°F · chance of rain'],
];
/** Sponsored guides by occasion: brand, guide title. */
const SPONSORED: Record<string, [sponsor: string, guide: string]> = {
  'Wedding guest': ['Maison Verre', 'Wedding season, 12 looks that travel'],
  'Art Basel': ['Halden', 'Art Basel Miami Beach: walking all day in style'],
};
const CARD_BG = ['#CBCBC7', '#D6D1C8', '#EDEDEA', '#E2E2DE'];

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default function OccasionScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ occasion?: string | string[]; city?: string | string[] }>();
  const initialOcc = first(params.occasion);
  const initialCity = CITIES.findIndex((c) => c[0] === first(params.city));

  const [occ, setOcc] = useState(initialOcc && LOOKS[initialOcc] ? initialOcc : 'Art Basel');
  const [c, setC] = useState(initialCity >= 0 ? initialCity : 1);
  const city = CITIES[c];
  const sp = SPONSORED[occ];
  const tag = c === 1 ? 'Warm-weather' : c === 2 ? 'Rain-ready' : 'Cold-ready';
  const card = (width - 32 - 10) / 2;

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <Header backHref="/Search" />
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.ink }}>
            <Label color={color.sub}>Wearing it to…</Label>
            <Text size={30} weight={300} accessibilityRole="header" accessibilityLiveRegion="polite" style={{ marginTop: 2 }}>
              {occ}
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist" accessibilityLabel="Occasion" contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingVertical: 12 }}>
            {OCCASIONS.map((o) => (
              <Chip key={o} caps label={o} role="tab" selected={occ === o} onPress={() => setOcc(o)} style={{ borderColor: color.ink }} />
            ))}
          </ScrollView>
          <View style={{ marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <View style={{ flex: 1, gap: 2 }} accessibilityLiveRegion="polite">
              <Label color={color.sub}>
                {city[0]} · {city[1]}
              </Label>
              <Text size={15}>{city[2]}</Text>
            </View>
            <SmallPill label="Change" accessibilityLabel="Change city" onPress={() => setC((i) => (i + 1) % CITIES.length)} />
          </View>
          {sp ? (
            <Press
              accessibilityRole="link"
              onPress={() => router.push('/Highlights')}
              style={{ marginTop: 12, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.ink, gap: 2 }}
            >
              <Label color={color.ember}>Guide · Presented by {sp[0]}</Label>
              <Text size={16} weight={300} color={color.paper}>
                {sp[1]}
              </Text>
            </Press>
          ) : null}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingTop: 14, paddingHorizontal: 16 }}>
            {LOOKS[occ].map(([name, j, tc, p, skin, by, wore], i) => (
              <Press
                key={`${occ}-${name}`}
                accessibilityRole="link"
                accessibilityLabel={`${name}, @${by}, ${wore}, ${tag}`}
                pressScale={0.98}
                onPress={() => router.push('/Look')}
                style={{ width: card, gap: 6 }}
              >
                <Stage look={{ j, tc, p, skin, bg: CARD_BG[i % CARD_BG.length], floor: color.darkStage }} height={220} radius={10} floorPct={0.15} figureTop={0.08} figureBottom={0.04}>
                  <View style={{ position: 'absolute', top: 8, left: 8, height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: 'rgba(255,255,255,.9)', justifyContent: 'center' }}>
                    <Label letterSpacing={1}>{tag}</Label>
                  </View>
                </Stage>
                <Text size={13} weight={500}>
                  {name}
                </Text>
                <Text size={12} color={color.sub}>
                  @{by} · {wore}
                </Text>
              </Press>
            ))}
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
