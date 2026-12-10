import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Header, ScreenTitle, Press, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ShareSheet } from '@/components/shop';
import { useListLoad } from '@/components/profile';
import { Twin, TwinAvatar, TwinLook, TwinLookRow, TwinLookRowSkeleton, useFit, fitSummary } from '@/components/fit';

/**
 * Fit Twins · feed (design/FitTwins.dc.html).
 * Back → /FitProfile; Share Fit Twins opens the share sheet (→ /NewMessage);
 * EDIT → /FitProfile. The title meta reads your fit from the fit store
 * ("5′6″ · S · Relaxed"). A strip of twins (tap to pick one, ring shows the
 * pick) above the pieces they kept, each opening /Product.
 *
 * Search params (optional):
 *   state   loading | empty | error   force a list state (default: loads in ~600 ms)
 */
const TWINS: Twin[] = [
  { name: 'noor.wears', mono: 'N', bg: '#5A3B2B', match: '96%' },
  { name: 'mara.s', mono: 'M', bg: '#8E2A22', match: '93%' },
  { name: 'kofi.m', mono: 'K', bg: '#3E3E3A', match: '90%' },
  { name: 'jules.k', mono: 'J', bg: '#8C8478', match: '88%' },
  { name: 'ava.lune', mono: 'A', bg: '#6E1E24', match: '87%' },
];
const LOOKS: TwinLook[] = [
  { by: 'noor.wears', body: '5’6″ · S', name: 'Soft-shoulder blazer', size: 'S', note: 'Room in the shoulder, sleeves just right', kept: '9 of 10 fit twins kept it', tone: { bg: '#CBCBC7', j: '#E4DDCD', tc: '#F6F4EE', p: '#E4DDCD', skin: '#5A3B2B' } },
  { by: 'mara.s', body: '5’5″ · S', name: 'Pleated trouser', size: '28', note: 'Size down if you’re between', kept: '8 of 10 fit twins kept it', tone: { bg: '#D6D1C8', j: '#BDB6A8', tc: '#F6F4EE', p: '#6E1E24', skin: '#D9AE90' } },
  { by: 'kofi.m', body: '5’7″ · S', name: 'Sheer knit tank', size: 'S', note: 'Runs long, tuck it in', kept: '9 of 10 fit twins kept it', tone: { bg: '#EDEDEA', j: '#1A1A1A', tc: '#F6F4EE', p: '#E4DDCD', skin: '#8A5A3C' } },
];

export default function FitTwinsScreen() {
  const router = useRouter();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const fit = useFit();
  const [picked, setPicked] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);
  const { status, retry } = useListLoad(state === 'empty' ? 0 : LOOKS.length, state, 600);

  return (
    <Screen>
      <Header
        backHref="/FitProfile"
        right={
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Press accessibilityLabel="Share Fit Twins" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <ShareUpIcon />
            </Press>
            <Press accessibilityRole="link" accessibilityLabel="Edit your fit" onPress={() => router.push('/FitProfile')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={11} letterSpacing={1}>
                EDIT
              </Text>
            </Press>
          </View>
        }
      />
      <ScreenScroll contentContainerStyle={{ paddingBottom: 30 + 44, flexGrow: 1 }}>
        <Rise style={{ flex: 1 }}>
          <ScreenTitle title="Fit Twins" right={<Label color={color.sub}>{fitSummary(fit)}</Label>} />
          <Text size={13} lineHeight={1.5} color={color.sub} style={{ paddingTop: 14, paddingHorizontal: 16 }}>
            Creators with your height, size and fit. What fits them is likely to fit you.
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingHorizontal: 16, paddingVertical: 14 }} accessibilityLabel="Your fit twins">
            {TWINS.map((t, i) => (
              <TwinAvatar key={t.name} twin={t} selected={picked === i} onPress={() => setPicked(i)} />
            ))}
          </ScrollView>
          <View style={{ paddingHorizontal: 16, flex: 1 }}>
            {status === 'loading' ? (
              <TwinLookRowSkeleton />
            ) : status === 'error' ? (
              <ErrorState what="your Fit Twins" onRetry={retry} style={{ paddingVertical: 40 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="◎" title="No Fit Twins yet" body="As more people with your height, size and fit keep pieces, they’ll show up here." actionLabel="Edit your fit" actionHref="/FitProfile" style={{ paddingVertical: 40 }} />
            ) : (
              <View style={{ gap: 18 }}>
                {LOOKS.map((l) => (
                  <TwinLookRow key={l.name} look={l} href="/Product" />
                ))}
              </View>
            )}
          </View>
        </Rise>
      </ScreenScroll>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share Fit Twins" url="https://poseclip.com/fit-twins" messageHref="/NewMessage" />
    </Screen>
  );
}

/** The design's share glyph (arrow up out of a tray), 20 pt. */
function ShareUpIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
      <Path d="M12 15V4M8 8l4-4 4 4M5 12v7h14v-7" fill="none" stroke={color.ink} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
