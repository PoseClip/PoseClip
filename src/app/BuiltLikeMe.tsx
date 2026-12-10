import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Press, Chip, ChipRow, Switch } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Stage, SponsoredBadge } from '@/components/discover';

/**
 * Search · People built like me (design/BuiltLikeMe.dc.html).
 * Tailoring looks filtered to people within ±1–3″ of your height, with the size they
 * wore and how it fit. Off shows every height and size (sponsored rows only while on).
 *
 * Search params (design state, for previewing):
 *   match — 'on' | 'off' (default 'on')
 *   range — '1' | '2' | '3' inches either side (default '2')
 *   e.g. /BuiltLikeMe?match=off
 */
type LookRow = [by: string, name: string, heightIn: number, size: string, fit: string, tip: string, bg: string, j: string, tc: string, p: string, skin: string, sponsor?: string];
const L: LookRow[] = [
  ['noor.wears', 'Soft-shoulder blazer', 66, 'S', 'Runs large', 'Sized down, shoulders still roomy', '#CBCBC7', '#E4DDCD', '#F6F4EE', '#E4DDCD', '#5A3B2B'],
  ['ava.lune', 'Pleated wool trouser', 66, '28', 'True to size', 'Waist sits right, no tailoring needed', '#E8E3D8', '#1A1A1A', '#F6F4EE', '#3E3E3A', '#D9AE90', 'Maison Verre'],
  ['mara.s', 'Pleated trouser', 65, '28', 'Runs small', 'Size up if you’re between', '#D6D1C8', '#BDB6A8', '#F6F4EE', '#6E1E24', '#D9AE90'],
  ['kofi.m', 'Wool overcoat', 72, 'L', 'True to size', 'Room for a knit underneath', '#EDEDEA', '#3E3E3A', '#F6F4EE', '#1A1A1A', '#8A5A3C'],
  ['jules.k', 'Cropped blazer', 67, 'S', 'True to size', 'Sleeves hit right at the wrist', '#E2E2DE', '#1A1A1A', '#F6F4EE', '#E4DDCD', '#D9AE90'],
  ['r.okafor', 'Double-breasted suit', 74, 'XL', 'Runs small', 'Took one size up', '#CBCBC7', '#2A3346', '#F6F4EE', '#2A3346', '#5A3B2B'],
];
const ME = 66;
const RANGES = [1, 2, 3];
const RANGE_LABELS = ['±1″', '±2″', '±3″'];
const COUNTS = ['148', '312', '466'];
const hl = (x: number) => `${Math.floor(x / 12)}′${x % 12}″`;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default function BuiltLikeMeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ match?: string | string[]; range?: string | string[] }>();
  const initialRange = RANGES.indexOf(Number(first(params.range)));
  const [on, setOn] = useState(first(params.match) !== 'off');
  const [r, setR] = useState(initialRange >= 0 ? initialRange : 1);
  const d = RANGES[r];

  const looks = L.filter((l) => (!on && !l[11]) || (on && Math.abs(l[2] - ME) <= d));
  const count = on ? COUNTS[r] : '4,820';
  const range = on ? `${hl(ME - d)}–${hl(ME + d)} · wears S · likes it relaxed` : 'Off · showing every height and size';

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <Header
            backHref="/Search"
            right={
              <Press accessibilityRole="link" accessibilityLabel="Edit your fit" onPress={() => router.push('/FitProfile')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Label letterSpacing={1}>Edit</Label>
              </Press>
            }
          />
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.ink, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <Text size={34} weight={300} accessibilityRole="header">
              Tailoring
            </Text>
            <Label color={color.sub} accessibilityLiveRegion="polite">
              {count} looks
            </Label>
          </View>
          <View
            style={{
              marginTop: 12,
              marginHorizontal: 16,
              paddingVertical: 12,
              paddingHorizontal: 14,
              borderRadius: 14,
              backgroundColor: on ? color.ink : color.surface,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <View style={{ flex: 1, gap: 2 }}>
              <Text size={15} weight={500} color={on ? color.paper : color.ink}>
                People built like me
              </Text>
              <Text size={12} color={on ? color.paper : color.ink} style={{ opacity: 0.75 }} accessibilityLiveRegion="polite">
                {range}
              </Text>
              <Text size={11} color={on ? color.paper : color.ink} style={{ opacity: 0.75 }}>
                A guide, not a guarantee: fit, size and color can vary.
              </Text>
            </View>
            <Switch value={on} onValueChange={setOn} accessibilityLabel="People built like me" />
          </View>
          {on ? (
            <ChipRow accessibilityLabel="Height range" style={{ paddingTop: 12, paddingHorizontal: 16 }}>
              {RANGE_LABELS.map((label, i) => (
                <Chip key={label} caps label={label} selected={r === i} onPress={() => setR(i)} />
              ))}
            </ChipRow>
          ) : null}
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 16 }}>
            {looks.map(([by, name, h, size, fit, tip, bg, j, tc, p, skin, sponsor]) => {
              const trueFit = fit === 'True to size';
              return (
                <Press
                  key={`${by}-${name}`}
                  accessibilityRole="link"
                  accessibilityLabel={`${sponsor ? `Sponsored by ${sponsor}. ` : ''}@${by}, ${name}, ${hl(h)}, wore ${size}, ${fit}. ${tip}`}
                  pressScale={0.98}
                  onPress={() => router.push('/Product')}
                  style={{ flexDirection: 'row', gap: 12 }}
                >
                  <Stage look={{ j, tc, p, skin, bg, floor: color.darkStage }} width={110} height={150} radius={10} floorPct={0.16} figureTop={0.08} figureBottom={0} />
                  <View style={{ flex: 1, gap: 4, paddingTop: 2 }}>
                    {sponsor ? <SponsoredBadge label={`Sponsored · ${sponsor}`} height={20} /> : null}
                    <Label color={color.sub}>@{by}</Label>
                    <Text size={15} weight={500}>
                      {name}
                    </Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                      <Tag label={hl(h)} />
                      <Tag label={`Wore ${size}`} />
                      <Tag label={fit} bg={trueFit ? '#EAF4EE' : '#FBEDE8'} fg={trueFit ? '#2E6B3A' : color.oxblood} />
                    </View>
                    <Text size={12} color={color.sub}>
                      {tip}
                    </Text>
                  </View>
                </Press>
              );
            })}
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}

/** 24 pt fact pill: height, size worn, and how it fit. */
function Tag({ label, bg = color.surface, fg = color.ink }: { label: string; bg?: string; fg?: string }) {
  return (
    <View style={{ height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: bg, justifyContent: 'center' }}>
      <Text size={12} color={fg}>
        {label}
      </Text>
    </View>
  );
}
