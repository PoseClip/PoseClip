import React, { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Press, Icon, Figure, Avatar, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * Start 3 · Build your book (design/Interests.dc.html).
 * Pick three or more styles, follow designers, then open the feed.
 */
const STYLES = [
  { label: 'Tailoring', j: '#E4DDCD', tc: '#F6F4EE', p: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  { label: 'Leather', j: '#5E3D2B', tc: '#EFEDE6', p: '#3B2C24', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  { label: 'Minimal', j: '#1A1A1A', tc: '#1A1A1A', p: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA', floor: '#9A9A95' },
  { label: 'Runway', j: '#6E1E24', tc: '#151515', p: '#1E1E1E', skin: '#D9AE90', bg: '#D6D1C8', floor: '#2B2A28' },
  { label: 'Pastel', j: '#BFD8D2', tc: '#BFD8D2', p: '#2A2A2A', skin: '#8A5A3C', bg: '#E2E2DE', floor: '#2B2A28' },
  { label: 'Workwear', j: '#BDB6A8', tc: '#2B2B2B', p: '#8C8478', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  { label: 'Denim', j: '#3E4A5C', tc: '#F6F4EE', p: '#2E3440', skin: '#D9AE90', bg: '#CBCBC7', floor: '#2B2A28' },
  { label: 'Evening', j: '#151515', tc: '#6E1E24', p: '#151515', skin: '#5A3B2B', bg: '#D6D1C8', floor: '#2B2A28' },
  { label: 'Camel', j: '#A9825F', tc: '#F6F4EE', p: '#2E3440', skin: '#5A3B2B', bg: '#E2E2DE', floor: '#2B2A28' },
];
const DESIGNERS = [
  { key: 'mv', mono: 'MV', name: 'Maison Verre', meta: 'Tailoring · Paris', bg: '#1A1A1A', fg: '#FFFFFF' },
  { key: 'la', mono: 'LA', name: 'Lune Atelier', meta: 'Shoes · Lisbon', bg: '#E4DDCD', fg: '#1A1A1A' },
  { key: 'os', mono: 'OS', name: 'Ondine Studio', meta: 'Knitwear · Copenhagen', bg: '#BFD8D2', fg: '#1A1A1A' },
  { key: 'kb', mono: 'KŌ', name: 'Kōbō', meta: 'Leather & denim · Osaka', bg: '#5E3D2B', fg: '#FFFFFF' },
];
const BAR_H = 106;

export default function InterestsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [on, setOn] = useState<Record<string, boolean>>({ Tailoring: true, Runway: true });
  const [follows, setFollows] = useState<Record<string, boolean>>({ mv: true });
  const picked = Object.values(on).filter(Boolean).length;
  const ready = picked >= 3;
  const tile = (width - 6 - 6) / 3;

  return (
    <Screen>
      <ScreenScroll bottomBar={BAR_H + Math.max(insets.bottom, 34) - 34}>
        <Rise>
          <Header backHref="/SignUp" center="Step 2 of 2" sidePadding={4} />
          <View style={{ paddingTop: 6, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Display accessibilityRole="header">Build your book</Display>
            <Text size={14} color={color.body} style={{ marginTop: 8 }}>
              Pick three or more. Your feed starts here.
            </Text>
          </View>
          <View accessibilityRole="list" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 3, paddingHorizontal: 3 }}>
            {STYLES.map((x) => {
              const sel = !!on[x.label];
              return (
                <Press
                  key={x.label}
                  accessibilityRole="checkbox"
                  accessibilityLabel={x.label}
                  accessibilityState={{ checked: sel }}
                  pressScale={0.98}
                  onPress={() => setOn((s) => ({ ...s, [x.label]: !sel }))}
                  style={{ width: tile, height: 168, backgroundColor: x.bg, overflow: 'hidden' }}
                >
                  <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: x.floor }} />
                  <View style={{ position: 'absolute', top: '9%', bottom: '5%', left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
                    <Figure height={168 * 0.86} jacket={x.j} shirt={x.tc} trouser={x.p} skin={x.skin} />
                  </View>
                  <Label letterSpacing={1} color={color.paper} style={{ position: 'absolute', left: 8, bottom: 6 }}>
                    {x.label}
                  </Label>
                  {sel ? (
                    <>
                      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderWidth: 3, borderColor: color.ink }} />
                      <View style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: 12, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                        <Icon name="check" size={12} color={color.paper} strokeWidth={3} />
                      </View>
                    </>
                  ) : null}
                </Press>
              );
            })}
          </View>
          <View accessibilityLabel="Designers to follow" style={{ paddingTop: 22, paddingHorizontal: 16, paddingBottom: 24 }}>
            <Label weight={500} letterSpacing={1.5} style={{ paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink }} accessibilityRole="header">
              Follow designers
            </Label>
            {DESIGNERS.map((d) => {
              const f = !!follows[d.key];
              return (
                <View key={d.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <Avatar initials={d.mono} size={40} bg={d.bg} fg={d.fg} />
                  <View style={{ flex: 1 }}>
                    <Text size={15} weight={500}>
                      {d.name}
                    </Text>
                    <Text size={12} color={color.sub}>
                      {d.meta}
                    </Text>
                  </View>
                  <Press
                    accessibilityLabel={`${f ? 'Unfollow' : 'Follow'} ${d.name}`}
                    accessibilityState={{ selected: f }}
                    onPress={() => setFollows((s) => ({ ...s, [d.key]: !f }))}
                    style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, borderWidth: f ? 1 : 0, borderColor: color.ink, backgroundColor: f ? 'transparent' : color.ink, alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Label letterSpacing={1.2} color={f ? color.ink : color.paper}>
                      {f ? 'Following' : 'Follow'}
                    </Label>
                  </Press>
                </View>
              );
            })}
          </View>
        </Rise>
      </ScreenScroll>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 12, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34), borderTopWidth: 1, borderTopColor: color.line, backgroundColor: color.paper }}>
        <Button
          title={ready ? 'Open my feed' : `Pick ${3 - picked} more`}
          variant={ready ? 'filled' : 'outline'}
          onPress={() => router.push('/Permissions')}
          style={{ justifyContent: 'space-between', paddingHorizontal: 22, backgroundColor: ready ? color.ink : color.line, borderWidth: 0 }}
          right={
            <Label letterSpacing={2} color={ready ? color.paper : color.body}>
              {picked} picked
            </Label>
          }
        />
      </View>
    </Screen>
  );
}
