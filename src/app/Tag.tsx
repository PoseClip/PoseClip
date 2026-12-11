import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useDraft } from '@/state/draft';
import { formatUSD } from '@/lib/rules/fees';
import { memorialRestrictions } from '@/lib/rules/memorial';
import { CheckRow } from '@/components/social';
import { useListLoad } from '@/components/profile';
import { StepHeader, TitleBlock, PieceCard, PieceForm, TickRow, NoteCard, draftActions, draftExtras, useDraftExtras, PIECE_DESIGNERS } from '@/components/create';

/**
 * Create 3 · The pieces (design/Tag.dc.html).
 * The pieces found in the look in a two-by-two ink grid with brand, item · size, price and
 * designer; "Add a piece" form; the memorial checkbox (ticking it makes the look private and
 * hides the commission/gifted note); the "Earns commission" note with the gifted checkbox;
 * "Show prices on the post" and the look total. Back goes to VideoEdit, Next to FitTags.
 * Every write goes through draftActions (memorial → private, commission and gifted cleared).
 * Search params: `state=loading|empty|error` previews the pieces grid's states (default: loaded).
 */
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const countWord = (n: number) => WORDS[n] ?? String(n);

export default function TagScreen() {
  const params = useLocalSearchParams<{ state?: string }>();
  const pieces = useDraft((s) => s.pieces);
  const memorial = useDraft((s) => s.memorial);
  const gifted = useDraft((s) => s.gifted);
  const caption = useDraft((s) => s.caption);
  const showPrices = useDraftExtras((s) => s.showPrices);
  useEffect(() => {
    draftActions.ensurePieces();
  }, []);
  const { status: state, retry: load } = useListLoad(pieces.length, params.state, 600);

  const totalCents = pieces.reduce((a, p) => a + (p.priceCents ?? 0), 0);
  const total = showPrices ? formatUSD(totalCents) : 'Price on request';
  const restrictions = memorialRestrictions({ caption, memorialBoxTicked: memorial });
  const count = state === 'ready' ? pieces.length : 4;

  return (
    <Screen>
      <StepHeader backHref="/VideoEdit" backLabel="Back to edit video" next={{ title: 'Next', href: '/FitTags', variant: 'pill' }} />
      <ScreenScroll form>
        <Rise>
          <TitleBlock title="The pieces" body={`We found ${countWord(count)} pieces. Confirm each brand and price, then tag the designer.`} style={{ paddingBottom: 16 }} />

          <View accessibilityLabel="Pieces in this look" style={{ marginHorizontal: 20, borderWidth: 1, borderColor: color.ink }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: color.ink }}>
              <Label letterSpacing={1.5} lineHeight={1.3}>
                Brown{'\n'}leather{'\n'}edit
              </Label>
              <Label letterSpacing={1.5} lineHeight={1.3} align="right" color={color.sub}>
                {count} pieces{'\n'}
                {total}
              </Label>
            </View>
            {state === 'loading' ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {[0, 1, 2, 3].map((i) => (
                  <View key={i} style={{ width: '50%', padding: 12, gap: 8 }}>
                    <Skeleton height={12} width="60%" />
                    <Skeleton height={54} width={72} style={{ alignSelf: 'center' }} />
                    <Skeleton height={16} width="70%" />
                    <Skeleton height={12} width="50%" />
                  </View>
                ))}
              </View>
            ) : state === 'error' ? (
              <ErrorState what="the pieces" onRetry={load} style={{ paddingVertical: 28 }} />
            ) : state === 'empty' ? (
              <EmptyState glyph="◻" title="No pieces found" body="Add the pieces in your look below so shoppers can find them." style={{ paddingVertical: 28 }} />
            ) : (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {pieces.map((p, i) => (
                  <PieceCard key={p.id} piece={p} n={i + 1} showPrice={showPrices} designer={PIECE_DESIGNERS[p.id]} rightLine={i % 2 === 0} bottomLine={i < pieces.length - 2 || (pieces.length % 2 === 1 && i === pieces.length - 2)} />
                ))}
              </View>
            )}
          </View>

          <PieceForm onAdd={(p, designer) => draftActions.addPiece(p, designer)} />

          <NoteCard outlined lineColor={memorial ? color.ink : color.line} style={{ marginTop: 24 }}>
            <TickRow title="This is for a memorial, RIP or celebration of life" checked={memorial} onChange={draftActions.setMemorial} />
            {memorial ? (
              <Text size={13} lineHeight={1.5} style={{ marginTop: 4 }} accessibilityLiveRegion="polite">
                <Text size={13} weight={500} lineHeight={1.5}>
                  This look stays private.
                </Text>{' '}
                Only you can see it. It never appears in followers’ feeds, Search, Occasions, Runway or Highlights, and it can’t be shared, promoted, sponsored or earn commission.
              </Text>
            ) : (
              <Text size={13} lineHeight={1.5} color={color.sub} style={{ marginTop: 4 }}>
                Memorial looks are always private. We also keep a look private if its caption or tags mention RIP, a death or a celebration of life.
              </Text>
            )}
          </NoteCard>

          {restrictions.canEarnCommission ? (
            <NoteCard>
              <Text size={13} lineHeight={1.5}>
                <Text size={13} weight={500} lineHeight={1.5}>
                  This look will show “Earns commission”.
                </Text>{' '}
                These brands pay you when people buy, so the label sits next to the pieces. It can’t be turned off.
              </Text>
              <TickRow title="A brand gifted me a piece or paid me for this post" checked={gifted} onChange={draftActions.setGifted} style={{ marginTop: 10 }} />
              {gifted ? (
                <Text size={13} lineHeight={1.5} color={color.sub} style={{ marginTop: 6 }} accessibilityLiveRegion="polite">
                  We’ll add “Gifted / paid partnership” at the top of your caption.
                </Text>
              ) : null}
            </NoteCard>
          ) : null}

          <View style={{ marginTop: 14, marginHorizontal: 20, marginBottom: 30, borderTopWidth: 1, borderTopColor: color.ink }}>
            <CheckRow title="Show prices on the post" checked={showPrices} onChange={(v) => draftExtras.set({ showPrices: v })} minHeight={52} />
            <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingTop: 16 }}>
              <Label letterSpacing={1.5}>Total look</Label>
              <Text size={28} weight={300} accessibilityLiveRegion="polite">
                {total}
              </Text>
            </View>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
