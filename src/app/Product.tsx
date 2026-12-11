import React, { useEffect, useRef, useState } from 'react';
import { Linking, ScrollView, useWindowDimensions, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Screen, Header, Press, Icon, Figure, Chip, BottomBar, Toast, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { bagActions, useBag } from '@/state/bag';
import { formatUSD } from '@/lib/rules/fees';
import { seedSampleBag } from '@/components/orders';
import { PriceLine, SizePicker, FitRow, FitScale, RatingStars, RatingBreakdown, ReviewCard, VideoReviewTile, LookTile, ShareSheet, LookbookSheet, Review, VideoReview, LookFigure } from '@/components/shop';

/**
 * Shop 1 · Piece, ratings & reviews (design/Product.dc.html).
 * Soft-shoulder blazer by Maison Verre: angle gallery, rating and fires, heat
 * level, reviewers' fit scale, color and size, fit-verified and "built like you"
 * cards, worn-in looks, seller, reviews with filters and video, details, and a
 * fixed Save / Add to bag bar.
 *
 * Search params (all optional; defaults are the design's):
 *   size    XS | S | M | L | XL                 (default S)
 *   color   Cream | Camel | Black               (default Cream)
 *   view    Front | Back | Detail | On body     (default Front)
 *   reviews ready | loading | empty | error     (default ready)   state of the reviews list
 *   fit     ready | loading | empty | error     (default ready)   state of the "People built like you" card
 * e.g. /Product?size=M&reviews=empty
 */
const PIECE = { id: 'mv-soft-shoulder-blazer', brand: 'Maison Verre', name: 'Soft-shoulder blazer', priceCents: 52000, sellerId: 'maison-verre', attributedCreator: 'noor.wears' } as const;
const COLORS = [
  { name: 'Cream', hex: '#E4DDCD' },
  { name: 'Camel', hex: '#A9825F' },
  { name: 'Black', hex: '#1A1A1A' },
] as const;
const VIEWS = [
  { label: 'Front', angle: 'Front' },
  { label: 'Back', angle: 'Back' },
  { label: 'Detail', angle: 'Detail' },
  { label: 'On body', angle: '3/4' },
] as const;
const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const;
const WORN: { by: string; figure: LookFigure }[] = [
  { by: 'noor.wears', figure: { jacket: '#E4DDCD', shirt: '#F6F4EE', trouser: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' } },
  { by: 'kofi.m', figure: { jacket: '#E4DDCD', shirt: '#1A1A1A', trouser: '#1A1A1A', skin: '#8A5A3C', bg: '#EDEDEA', floor: '#E1E1DD' } },
  { by: 'jules.k', figure: { jacket: '#1A1A1A', shirt: '#F6F4EE', trouser: '#BDB6A8', skin: '#D9AE90', bg: '#CBCBC7', floor: '#2B2A28' } },
  { by: 'mara.s', figure: { jacket: '#A9825F', shirt: '#F6F4EE', trouser: '#2E3440', skin: '#5A3B2B', bg: '#E2E2DE', floor: '#2B2A28' } },
  { by: 'r.okafor', figure: { jacket: '#E4DDCD', shirt: '#6E1E24', trouser: '#E4DDCD', skin: '#5A3B2B', bg: '#D6D1C8', floor: '#2B2A28' } },
];
const DETAILS = [
  { title: 'Fit & fabric', body: 'Relaxed through the body with a soft, unpadded shoulder. 100% virgin wool, half-lined in cupro. Dry clean.' },
  { title: 'Shipping & returns', body: 'Ships from Paris in 2–4 days. Free returns within 30 days. EU and UK buyers also have a 14-day right to withdraw, with a Withdraw button in Orders. Prices include VAT; duties and import taxes are shown at checkout.' },
  { title: 'Product safety', body: 'Made by Maison Verre SAS, 14 Rue de Saintonge, 75003 Paris, France (also the EU responsible person). Contains wool: dry clean only. Keep plastic packaging away from children.' },
  { title: 'Creator credit', body: 'Bought through a look? The stylist who tagged it earns a share of the sale.' },
];
const REVIEWS: Review[] = [
  { id: 1, stars: 5, title: 'The shoulder is everything', body: 'Sized up to S for the soft shoulder like Noor. Drapes perfectly over a knit, and the wool is heavier than it looks.', fit: 'True to size', size: 'S', by: 'mara.s', when: '2 days ago', video: true, photo: true, helpful: 48, badge: 'Verified buyer' },
  { id: 2, stars: 5, title: 'Worth the six angles', body: 'Watched the angle clip before buying. Exactly what arrived. The back view is the best part.', fit: 'True to size', size: 'M', by: 'kofi.m', when: '1 week ago', video: false, photo: true, helpful: 31, badge: 'Gifted by Maison Verre, not bought' },
  { id: 3, stars: 4, title: 'Slightly long in the sleeve', body: 'Beautiful cloth. I’m 5’3” and the sleeves sit a little past the wrist, so I had them taken up.', fit: 'Runs slightly long', size: 'XS', by: 'jules.k', when: '2 weeks ago', video: true, photo: false, helpful: 19, badge: 'Verified buyer' },
];
const FILTERS = [
  ['All', 'All · 312'],
  ['Video', 'Video · 24'],
  ['Photos', 'Photos · 61'],
  ['5 stars', '5 stars'],
] as const;
const DIST = [
  [5, 88],
  [4, 8],
  [3, 2],
  [2, 1],
  [1, 1],
] as const;
const VIDS: VideoReview[] = [
  { by: 'mara.s', stars: 5, dur: '0:32', fit: 'S · True to size', jacket: '#E4DDCD', trouser: '#2E2E2C', skin: '#5A3B2B', bg: '#CBCBC7' },
  { by: 'jules.k', stars: 4, dur: '0:48', fit: 'XS · Sleeve long', jacket: '#E4DDCD', trouser: '#E4DDCD', skin: '#D9AE90', bg: '#D6D1C8' },
  { by: 'r.okafor', stars: 5, dur: '0:21', fit: 'M · True to size', jacket: '#A9825F', trouser: '#1A1A1A', skin: '#5A3B2B', bg: '#E2E2DE' },
  { by: 'ava.lune', stars: 5, dur: '0:40', fit: 'S · True to size', jacket: '#1A1A1A', trouser: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA' },
];
const DISCLAIMER = 'Fit, size and color can still vary. Fit matches, size picks and reviews are a guide, not a guarantee, and colors on screen may look different in person. Prices are set by each seller and can change until you check out. POSECLIP isn’t responsible for how a piece fits or looks; returns follow the seller’s policy, and your rights under consumer law aren’t affected.';

type ListState = 'ready' | 'loading' | 'empty' | 'error';
const asState = (v: string | string[] | undefined): ListState => (v === 'loading' || v === 'empty' || v === 'error' ? v : 'ready');

/** A list's load state, previewable from the URL; retry goes through loading back to ready. */
function useListState(initial: ListState) {
  const [state, setState] = useState<ListState>(initial);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const retry = () => {
    setState('loading');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('ready'), 700);
  };
  return [state, retry] as const;
}

export default function ProductScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ size?: string; color?: string; view?: string; reviews?: string; fit?: string }>();
  const bagCount = useBag((s) => s.items.reduce((n, i) => n + i.qty, 0));
  // The design's header shows the bag with its two sample pieces ("Bag, 2 items").
  useEffect(seedSampleBag, []);

  const [view, setView] = useState(() => Math.max(0, VIEWS.findIndex((v) => v.label === params.view)));
  const [colorIx, setColorIx] = useState(() => Math.max(0, COLORS.findIndex((c) => c.name === params.color)));
  const [size, setSize] = useState<string>(() => (SIZES.includes(params.size as (typeof SIZES)[number]) ? (params.size as string) : 'S'));
  const [open, setOpen] = useState(0);
  const [liked, setLiked] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>('All');
  const [helpful, setHelpful] = useState<Record<string, boolean>>({});
  const [shareOpen, setShareOpen] = useState(false);
  const [lbOpen, setLbOpen] = useState(false);
  const [lbToast, setLbToast] = useState('');
  const [reviewsState, retryReviews] = useListState(asState(params.reviews));
  const [fitState, retryFit] = useListState(asState(params.fit));
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [reviewsY, setReviewsY] = useState(0);

  // A size chosen on the Size guide ("Choose M") comes back through the URL: adopt it when the param changes.
  const [prevParamSize, setPrevParamSize] = useState(params.size);
  if (params.size !== prevParamSize) {
    setPrevParamSize(params.size);
    if (params.size && SIZES.includes(params.size as (typeof SIZES)[number])) setSize(params.size);
  }

  const heroH = Math.round((width * 440) / 390);
  const barH = 12 + 52 + Math.max(insets.bottom, 16);
  const picked = COLORS[colorIx];
  const shown = REVIEWS.filter((r) => filter === 'All' || (filter === 'Video' && r.video) || (filter === 'Photos' && r.photo) || (filter === '5 stars' && r.stars === 5));
  const showVideos = filter === 'All' || filter === 'Video';
  const toReviews = () => scrollRef.current?.scrollTo({ y: Math.max(0, reviewsY - insets.top - 8), animated: true });

  const addToBag = () => {
    bagActions.add({ ...PIECE, pieceId: PIECE.id, size, color: picked.name });
    router.push('/Bag');
  };

  return (
    <Screen>
      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} contentInsetAdjustmentBehavior="never" contentContainerStyle={{ paddingBottom: barH + 12 }}>
        <Rise>
          <Hero>
            <View style={{ height: heroH, backgroundColor: color.stone, overflow: 'hidden' }}>
              <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: color.darkStage }} />
              <View style={{ position: 'absolute', top: '9%', bottom: '5%', left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }} accessibilityLabel={`${PIECE.name}, ${picked.name}, ${VIEWS[view].label}`} accessibilityRole="image">
                <Figure angle={VIEWS[view].angle} height={heroH * 0.86} jacket={picked.hex} trouser="#2E2E2C" shirt="#F6F4EE" />
              </View>
              <Header
                backHref="/Look"
                center={<View />}
                style={{ position: 'absolute', top: 0, left: 0, right: 0 }}
                right={
                  <View style={{ flexDirection: 'row' }}>
                    <Press accessibilityLabel="Share" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name="share" size={20} color={color.ink} strokeWidth={1.5} />
                    </Press>
                    <Press accessibilityLabel={`Bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`} onPress={() => router.push('/Bag')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name="bag" size={20} color={color.ink} strokeWidth={1.5} />
                      {bagCount > 0 ? (
                        <View style={{ position: 'absolute', top: 6, right: 4, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>
                          <Text size={11} color={color.paper} lineHeight={1}>
                            {bagCount}
                          </Text>
                        </View>
                      ) : null}
                    </Press>
                  </View>
                }
              />
              <View accessibilityRole="radiogroup" accessibilityLabel="Product angles" style={{ position: 'absolute', left: 0, right: 0, bottom: 12, flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
                {VIEWS.map((v, i) => {
                  const on = view === i;
                  return (
                    <Press key={v.label} accessibilityRole="radio" accessibilityState={{ selected: on, checked: on }} onPress={() => setView(i)} style={{ height: 30, paddingHorizontal: 12, borderRadius: 15, backgroundColor: on ? color.paper : 'rgba(17,17,17,.35)', borderWidth: on ? 0 : 1, borderColor: 'rgba(255,255,255,.6)', alignItems: 'center', justifyContent: 'center' }}>
                      <Label letterSpacing={1} color={on ? color.ink : color.paper}>
                        {v.label}
                      </Label>
                    </Press>
                  );
                })}
              </View>
            </View>
          </Hero>

          <View style={{ paddingTop: 16, paddingHorizontal: 16, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Press accessibilityRole="link" accessibilityLabel="Maison Verre, verified" onPress={() => router.push('/Designer')} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 }}>
                <Label letterSpacing={1.5}>Maison Verre</Label>
                <Svg width={12} height={12} viewBox="0 0 24 24" aria-hidden>
                  <Circle cx="12" cy="12" r="10" fill={color.ink} />
                  <Path d="M7 12l3 3 7-7" fill="none" stroke={color.paper} strokeWidth={2.4} />
                </Svg>
              </Press>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginTop: -8 }}>
              <Text size={28} weight={300} lineHeight={1.15} accessibilityRole="header" style={{ flexShrink: 1 }}>
                {PIECE.name}
              </Text>
              <PriceLine priceCents={PIECE.priceCents} size={20} />
            </View>
            <Text size={12} color={color.sub}>
              Seen in 412 looks · Tagged by @noor.wears, who earns a commission if you buy
            </Text>
          </View>

          <View accessibilityLabel="Rating and likes" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 8, paddingHorizontal: 16 }}>
            <Press accessibilityRole="link" accessibilityLabel="Rated 4.8 out of 5, 312 reviews" onPress={toReviews} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 }}>
              <RatingStars rating={4.8} />
              <Text size={14} weight={500}>
                4.8
              </Text>
              <Text size={12} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                312 reviews
              </Text>
            </Press>
            <View style={{ flex: 1 }} />
            <Press accessibilityLabel="Fire this piece" accessibilityState={{ selected: liked }} haptic="light" onPress={() => setLiked((v) => !v)} style={{ height: 40, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: color.lineStrong, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name="fire" size={17} color={liked ? color.warning : color.ink} fill={liked ? color.warning : 'none'} strokeWidth={1.6} />
              <Text size={13}>{liked ? '2,149' : '2,148'}</Text>
            </Press>
          </View>

          <View accessibilityLabel="Heat level: semi-hot" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6, marginHorizontal: 16, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: '#FBF1EC', borderRadius: 10 }}>
            <View style={{ flexDirection: 'row', gap: 2 }} accessible={false}>
              <Icon name="fire" size={18} color={color.warning} fill={color.warning} strokeWidth={1.6} />
              <Icon name="fire" size={18} color={color.warning} fill={color.warning} strokeWidth={1.6} />
              <Icon name="fire" size={18} color={color.warning} strokeWidth={1.6} />
            </View>
            <View style={{ flex: 1 }}>
              <Text size={13} weight={600} color={color.oxblood}>
                Semi-hot
              </Text>
              <Text size={11} color={color.body}>
                2,148 fires · heating up this week
              </Text>
            </View>
            <Label letterSpacing={1} color={color.sub}>
              Warm · Semi · Hot
            </Label>
          </View>

          <FitScale title="Fits true to size" meta="87% of 312 reviewers" position={0.52} activeIndex={1} note="Width: regular · Shoulder: relaxed · Most people order their usual size." style={{ marginTop: 14, marginHorizontal: 16 }} />

          <View accessibilityLabel="Color" style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <Label letterSpacing={1.5} color={color.sub}>
              Color · {picked.name}
            </Label>
            <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}>
              {COLORS.map((c, i) => {
                const on = colorIx === i;
                return (
                  <Press key={c.name} accessibilityRole="radio" accessibilityLabel={c.name} accessibilityState={{ selected: on, checked: on }} haptic="selection" onPress={() => setColorIx(i)} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: on ? color.ink : color.lineStrong, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ width: 42, height: 42, borderRadius: 21, borderWidth: 3, borderColor: color.paper, backgroundColor: c.hex }} />
                  </Press>
                );
              })}
            </View>
          </View>

          <View accessibilityLabel="Size" style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: -14 }}>
              <Label letterSpacing={1.5} color={color.sub}>
                Size
              </Label>
              <TextLink label="Fit Twins" onPress={() => router.push('/FitTwins')} />
              <TextLink label="Compare" onPress={() => router.push('/Compare')} />
              <TextLink label="Size guide" onPress={() => router.push('/SizeGuide')} />
            </View>
            <SizePicker sizes={SIZES} value={size} onChange={setSize} style={{ marginTop: 8 }} />
            <FitRow who="Noor" size="S" note="sized up for the shoulder." style={{ marginTop: 8 }} />
            <Press accessibilityRole="link" accessibilityLabel="Fit-verified for you. Likely to fit in S, based on 23 people built like you" pressScale={0.98} onPress={() => router.push('/FitVerified')} style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: '#2E6B3A' }}>
              <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#2E6B3A', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="check" size={13} color={color.paper} strokeWidth={2.2} />
              </View>
              <View style={{ flex: 1, gap: 1 }}>
                <Label letterSpacing={1.4} color="#2E6B3A">
                  Fit-verified for you
                </Label>
                <Text size={13}>Likely to fit in S, based on 23 people built like you</Text>
              </View>
            </Press>
            <BuiltLikeYou state={fitState} onRetry={retryFit} onPress={() => router.push('/BuiltLikeMe')} />
          </View>

          <Text size={11} lineHeight={1.5} color={color.sub} style={{ marginTop: 18, marginHorizontal: 16 }}>
            {DISCLAIMER}
          </Text>

          <View accessibilityLabel="Worn in" style={{ paddingTop: 22 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginTop: -14 }}>
              <Label letterSpacing={1.5}>Worn in these looks</Label>
              <Press accessibilityRole="link" accessibilityLabel="All 412 looks" onPress={() => router.push('/Designer')} style={{ minHeight: 44, minWidth: 44, alignItems: 'flex-end', justifyContent: 'center' }}>
                <Label letterSpacing={1.5} color={color.sub}>
                  All 412
                </Label>
              </Press>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 3 }}>
              {WORN.map((x) => (
                <LookTile key={x.by} by={x.by} figure={x.figure} href="/Main" />
              ))}
            </ScrollView>
          </View>

          <View accessibilityLabel="Seller" style={{ marginTop: 16, marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderWidth: 1, borderColor: color.line, borderRadius: 14, gap: 6 }}>
            <Label letterSpacing={1.5} color={color.sub}>
              Sold by
            </Label>
            <Text size={15}>
              Maison Verre SAS{' '}
              <Text size={12} color={color.success}>
                · Verified business
              </Text>
            </Text>
            <Text size={13} lineHeight={1.5} color={color.body}>
              14 Rue de Saintonge, 75003 Paris, France · contact@maisonverre.fr
            </Text>
            <View style={{ flexDirection: 'row', gap: 20, flexWrap: 'wrap', marginVertical: -10 }}>
              <Press accessibilityRole="link" onPress={() => router.push('/Chat')} style={{ minHeight: 44, justifyContent: 'center' }}>
                <Text size={13} style={{ textDecorationLine: 'underline' }}>
                  Message seller
                </Text>
              </Press>
              <Press accessibilityRole="link" onPress={() => router.push('/Report')} style={{ minHeight: 44, justifyContent: 'center' }}>
                <Text size={13} color={color.oxblood} style={{ textDecorationLine: 'underline' }}>
                  Report this seller
                </Text>
              </Press>
            </View>
            <Text size={12} lineHeight={1.5} color={color.sub}>
              Something wrong? Contact POSECLIP at{' '}
              <Text size={12} color={color.sub} accessibilityRole="link" onPress={() => void Linking.openURL('mailto:support@poseclip.com').catch(() => undefined)} style={{ textDecorationLine: 'underline' }}>
                support@poseclip.com
              </Text>{' '}
              or{' '}
              <Text size={12} color={color.sub} accessibilityRole="link" onPress={() => void Linking.openURL('tel:+18444569624').catch(() => undefined)} style={{ textDecorationLine: 'underline' }}>
                844-456-9624
              </Text>
              .
            </Text>
          </View>
        </Rise>

        <View accessibilityLabel="Reviews" onLayout={(e) => setReviewsY(e.nativeEvent.layout.y)} style={{ marginTop: 26 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginHorizontal: 16, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: color.ink }}>
            <Text size={26} weight={300} accessibilityRole="header">
              Reviews
            </Text>
            <Text size={12} color={color.sub}>
              4.8 out of 5 · 312
            </Text>
          </View>
          <RatingBreakdown rating={4.8} dist={DIST} style={{ paddingTop: 14, paddingHorizontal: 16 }} />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="radiogroup" accessibilityLabel="Filter reviews" contentContainerStyle={{ paddingTop: 16, paddingHorizontal: 16, gap: 8 }}>
            {FILTERS.map(([k, label]) => (
              <Chip key={k} label={label} selected={filter === k} onPress={() => setFilter(k)} style={{ height: 34, paddingHorizontal: 14, borderRadius: 17 }} />
            ))}
          </ScrollView>

          {reviewsState === 'loading' ? (
            <View style={{ paddingHorizontal: 16, paddingTop: 18, gap: 12 }}>
              <Skeleton height={14} width="40%" />
              <Skeleton height={210} />
              <Skeleton height={18} width="60%" />
              <Skeleton height={60} />
              <Skeleton height={18} width="55%" />
              <Skeleton height={60} />
            </View>
          ) : reviewsState === 'error' ? (
            <ErrorState what="reviews" onRetry={retryReviews} style={{ paddingVertical: 32 }} />
          ) : reviewsState === 'empty' ? (
            <EmptyState glyph="☆" title="No reviews yet" body="Be the first. Buy it, wear it, and tell people how it fits." style={{ paddingVertical: 32 }} />
          ) : (
            <>
              {showVideos ? (
                <>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 18, paddingHorizontal: 16, paddingBottom: 8 }}>
                    <Label letterSpacing={1.4}>Video reviews</Label>
                    <Label letterSpacing={1.4} color={color.sub}>
                      24
                    </Label>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
                    {VIDS.map((v) => (
                      <VideoReviewTile key={v.by} video={v} href="/ReviewVideo" />
                    ))}
                  </ScrollView>
                </>
              ) : null}
              <View style={{ paddingTop: 8, paddingHorizontal: 16 }}>
                {shown.map((r) => (
                  <ReviewCard key={r.id} review={r} helpful={!!helpful[r.id]} onHelpful={() => setHelpful((h) => ({ ...h, [r.id]: !h[r.id] }))} videoHref="/ReviewVideo" />
                ))}
                <Press accessibilityRole="link" onPress={toReviews} style={{ marginTop: 12, height: 46, borderRadius: 23, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                  <Label letterSpacing={1.4}>All 312 reviews</Label>
                </Press>
                <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10 }}>
                  Every rating is shown, low ones included, and the seller can’t remove them. Reviews from people who got the piece free say Gifted. Reviews aren’t paid for or written by POSECLIP.
                </Text>
              </View>
            </>
          )}
        </View>

        <View accessibilityLabel="Details" style={{ marginTop: 22, marginHorizontal: 16, marginBottom: 24, borderTopWidth: 1, borderTopColor: color.ink }}>
          {DETAILS.map((d, i) => {
            const isOpen = open === i;
            return (
              <View key={d.title} style={{ borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Press accessibilityState={{ expanded: isOpen }} pressScale={1} onPress={() => setOpen(isOpen ? -1 : i)} style={{ minHeight: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text size={15}>{d.title}</Text>
                  <Text size={18} weight={300} accessible={false}>
                    {isOpen ? '−' : '+'}
                  </Text>
                </Press>
                {isOpen ? (
                  <Text size={13} lineHeight={1.5} color={color.body} style={{ marginBottom: 14 }}>
                    {d.body}
                  </Text>
                ) : null}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <BottomBar style={{ paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Press accessibilityLabel="Save to lookbook" onPress={() => setLbOpen(true)} style={{ width: 52, height: 52, borderRadius: 26, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="save" size={20} color={color.ink} strokeWidth={1.4} />
        </Press>
        <Press accessibilityLabel={`Add to bag, ${size}, ${formatUSD(PIECE.priceCents)}`} haptic="light" onPress={addToBag} style={{ flex: 1, height: 52, borderRadius: 26, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22 }}>
          <Label letterSpacing={2} color={color.paper}>
            Add to bag · {size}
          </Label>
          <PriceLine priceCents={PIECE.priceCents} size={15} color={color.paper} />
        </Press>
      </BottomBar>

      {lbToast && !lbOpen ? <Toast message={lbToast} actionLabel="Change" onAction={() => setLbOpen(true)} bottom={barH + 16} /> : null}
      <LookbookSheet visible={lbOpen} onClose={() => setLbOpen(false)} itemId={PIECE.id} onDone={setLbToast} />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share piece" messageHref="/NewMessage" />
    </Screen>
  );
}

/** 11 pt underlined inline link with a 44 pt tall hit area (Fit Twins · Compare · Size guide). */
function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Press accessibilityRole="link" onPress={onPress} style={{ minHeight: 44, justifyContent: 'center' }}>
      <Text size={11} style={{ textDecorationLine: 'underline' }}>
        {label}
      </Text>
    </Press>
  );
}

/** "People built like you" card with its loading, empty and error states. Fit data is self-reported (height, size worn, fit). */
function BuiltLikeYou({ state, onRetry, onPress }: { state: ListState; onRetry: () => void; onPress: () => void }) {
  const box = { marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: color.surface } as const;
  if (state === 'loading') {
    return (
      <View style={[box, { gap: 8 }]}>
        <Skeleton height={11} width="55%" />
        <Skeleton height={16} width="85%" />
      </View>
    );
  }
  if (state === 'error') {
    return (
      <View style={[box, { flexDirection: 'row', alignItems: 'center', gap: 10 }]} accessibilityLiveRegion="polite">
        <Text size={13} color={color.body} style={{ flex: 1 }}>
          Couldn’t load people built like you.
        </Text>
        <Press accessibilityLabel="Try again" onPress={onRetry} style={{ height: 36, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
          <Label letterSpacing={1.2}>Try again</Label>
        </Press>
      </View>
    );
  }
  if (state === 'empty') {
    return (
      <Press accessibilityRole="link" pressScale={0.98} onPress={onPress} style={[box, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
        <View style={{ flex: 1, gap: 2 }}>
          <Label letterSpacing={1.4} color={color.sub}>
            People built like you
          </Label>
          <Text size={14}>No fit reports yet from people your height. Add your height and size to be the first.</Text>
        </View>
        <Icon name="chevronRight" size={16} color={color.ink} />
      </Press>
    );
  }
  return (
    <Press accessibilityRole="link" accessibilityLabel="People built like you, 5′4″ to 5′8″. 18 of 23 say it runs large, most wear one size down" pressScale={0.98} onPress={onPress} style={[box, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
      <View style={{ flex: 1, gap: 2 }}>
        <Label letterSpacing={1.4} color={color.sub}>
          People built like you · 5′4″–5′8″
        </Label>
        <Text size={14}>18 of 23 say it runs large · most wear one size down</Text>
      </View>
      <Icon name="chevronRight" size={16} color={color.ink} />
    </Press>
  );
}
