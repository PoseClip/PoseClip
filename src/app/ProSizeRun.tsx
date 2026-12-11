import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Button, Chip, EmptyState, ErrorState, Header, Screen, ScreenScroll, ScreenTitle, Skeleton } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useListLoad } from '@/components/profile';
import { FadeFooter, FADE_FOOTER_HEIGHT } from '@/components/create';
import { DemandBars, SIZE_RUN_PIECES, sizeRunAdvice, sizeRunRows } from '@/components/storefront';

/**
 * Pro · Size-Run demand (design/ProSizeRun.dc.html).
 * Pick a piece (radio chips); each size shows shoppers who looked for it in the last
 * 30 days against stock, flagged Short / Over / OK, and a "Next run" line. The footer
 * opens '/MadeToDemand' ("Open a pre-order for the gaps"). Back goes to '/Sellers'.
 * Search params: `state=loading|empty|error` previews the size list (default: loaded).
 */
export default function ProSizeRunScreen() {
  const params = useLocalSearchParams<{ state?: string }>();
  const [k, setK] = useState(0);
  const piece = SIZE_RUN_PIECES[k];
  const rows = sizeRunRows(piece.sizes);
  const { status, retry } = useListLoad(rows.length, params.state, 600);

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={FADE_FOOTER_HEIGHT + 40}>
        <Rise>
          <ScreenTitle
            title="Size-Run demand"
            right={
              <Label letterSpacing={1.4} color={color.oxblood}>
                Pro
              </Label>
            }
          />
          <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            How many shoppers looked for each size of your piece in the last 30 days, next to what you have in stock. Plan your next run before you cut.
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="radiogroup" accessibilityLabel="Piece" style={{ marginTop: 9 }} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 4, gap: 6 }}>
            {SIZE_RUN_PIECES.map((p, i) => (
              <Chip key={p.name} caps label={p.name} selected={i === k} onPress={() => setK(i)} />
            ))}
          </ScrollView>
          <View style={{ marginTop: 12, paddingHorizontal: 16 }}>
            {status === 'loading' ? (
              [0, 1, 2, 3, 4, 5].map((i) => (
                <View key={i} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <Skeleton width={30} height={14} />
                  <View style={{ flex: 1, gap: 6 }}>
                    <Skeleton height={8} width={`${80 - i * 10}%`} radius={0} />
                    <Skeleton height={10} width="45%" />
                  </View>
                  <Skeleton width={36} height={10} />
                </View>
              ))
            ) : status === 'error' ? (
              <ErrorState what="size demand" onRetry={retry} style={{ paddingVertical: 32 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="▭" title="No size data yet" body="Once shoppers filter or pick sizes for this piece, demand shows here." style={{ paddingVertical: 32 }} />
            ) : (
              <DemandBars rows={rows} />
            )}
          </View>
          {status === 'ready' ? (
            <View style={{ marginTop: 18, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: color.surface }} accessibilityLiveRegion="polite">
              <Text size={13} lineHeight={1.45} color={color.body}>
                <Text size={13} weight={500} color={color.body}>
                  Next run:{' '}
                </Text>
                {sizeRunAdvice(rows)}
              </Text>
            </View>
          ) : null}
          <Text size={11} lineHeight={1.5} color={color.sub} style={{ marginTop: 12, marginHorizontal: 16 }}>
            Counts are totals from shoppers’ size filters and size picks. You never see who searched or their fit details.
          </Text>
        </Rise>
      </ScreenScroll>
      <FadeFooter fadeStop={0.24}>
        <Button title="Open a pre-order for the gaps" href="/MadeToDemand" style={{ height: 54, borderRadius: 27 }} />
      </FadeFooter>
    </Screen>
  );
}
