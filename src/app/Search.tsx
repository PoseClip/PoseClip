import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, TextInput, useWindowDimensions, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Press, Icon, Avatar, Chip, ChipRow, TabBar, Skeleton, EmptyState, AngleRing, ANGLES, AngleName } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { Stage, Palette, FollowButton, SponsoredBadge } from '@/components/discover';

/**
 * Search & discover (design/Search.dc.html).
 * Search field, "Wearing it to…" and "People built like me" entry points, a sponsored
 * listing, filter chips, trending angles, designers to know and shop by piece.
 *
 * Search params (for previewing states):
 *   q — starts the screen with this query already searched, e.g.
 *       /Search?q=velvet%20opera%20gloves shows the "No results" state from design/AppStates.
 *
 * Tab bar (via <TabBar />, no active tab): '/Main', '/Runway', '/Capture', '/Highlights', '/Profile'.
 */
const PAL: Record<string, Palette> = {
  cream: { j: '#E4DDCD', tc: '#F6F4EE', p: '#E4DDCD', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  leather: { j: '#5E3D2B', tc: '#EFEDE6', p: '#3B2C24', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
  black: { j: '#1A1A1A', tc: '#1A1A1A', p: '#1A1A1A', skin: '#D9AE90', bg: '#EDEDEA', floor: '#E1E1DD' },
  oxblood: { j: '#6E1E24', tc: '#151515', p: '#1E1E1E', skin: '#D9AE90', bg: '#D6D1C8', floor: '#2B2A28' },
  mint: { j: '#BFD8D2', tc: '#BFD8D2', p: '#2A2A2A', skin: '#8A5A3C', bg: '#E2E2DE', floor: '#2B2A28' },
  stone: { j: '#BDB6A8', tc: '#2B2B2B', p: '#8C8478', skin: '#5A3B2B', bg: '#CBCBC7', floor: '#2B2A28' },
};
const ICON = {
  jacket: 'M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z M32 13 L32 44',
  top: 'M24 6 L28 6 Q32 12 36 6 L40 6 L40 14 Q44 18 44 24 L44 44 L20 44 L20 24 Q20 18 24 14 Z',
  trousers: 'M20 6 H44 L48 44 H38 L32 18 L26 44 H16 Z',
  loafer: 'M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z M20 26 H34',
  glasses: 'M6 16 H58 M10 16 Q10 30 20 30 Q30 30 31 16 M33 16 Q34 30 44 30 Q54 30 54 16',
  bag: 'M14 18 H50 L47 42 H17 Z M24 18 Q24 8 32 8 Q40 8 40 18',
};
const CHIPS = ['All', 'Tailoring', 'Denim', 'Runway', 'Evening', 'Street'];
/** Trending tiles: palette, label. Tiles 0 and 4 turn through all six angles. */
const TREND: { pal: string; label: string; angle: AngleName; multi: boolean }[] = [
  { pal: 'cream', label: 'Walk', angle: 'Front', multi: true },
  { pal: 'oxblood', label: 'Runway', angle: 'Front', multi: false },
  { pal: 'mint', label: 'Detail', angle: 'Detail', multi: false },
  { pal: 'leather', label: 'Sit', angle: 'Front', multi: false },
  { pal: 'black', label: '360°', angle: 'Front', multi: true },
  { pal: 'stone', label: 'Back', angle: 'Back', multi: false },
];
const DESIGNERS = [
  { key: 'mv', mono: 'MV', name: 'Maison Verre', meta: 'Tailoring · Paris · 1,284 looks', bg: '#1A1A1A', fg: '#FFFFFF' },
  { key: 'la', mono: 'LA', name: 'Lune Atelier', meta: 'Shoes · Lisbon · 642 looks', bg: '#E4DDCD', fg: '#1A1A1A' },
  { key: 'os', mono: 'OS', name: 'Ondine Studio', meta: 'Knitwear · Copenhagen · 508 looks', bg: '#BFD8D2', fg: '#1A1A1A' },
  { key: 'kb', mono: 'KŌ', name: 'Kōbō', meta: 'Leather & denim · Osaka · 377 looks', bg: '#5E3D2B', fg: '#FFFFFF' },
];
const CATS: { label: string; icon: string }[] = [
  { label: 'Blazers', icon: ICON.jacket },
  { label: 'Knits', icon: ICON.top },
  { label: 'Trousers', icon: ICON.trousers },
  { label: 'Shoes', icon: ICON.loafer },
  { label: 'Eyewear', icon: ICON.glasses },
  { label: 'Bags', icon: ICON.bag },
];
/** What a query can find locally: designers, pieces, and looks / runways / editorial by subject. */
const LOOK_SUBJECTS: { label: string; meta: string; href: '/Main' | '/Runway' | '/Highlights' }[] = [
  { label: 'Tailoring looks', meta: 'Looks · 1,284', href: '/Main' },
  { label: 'Denim looks', meta: 'Looks · 912', href: '/Main' },
  { label: 'Evening looks', meta: 'Looks · 640', href: '/Main' },
  { label: 'Street looks', meta: 'Looks · 1,090', href: '/Main' },
  { label: 'Runway · Winter tailoring', meta: 'Runway · Maison Verre', href: '/Runway' },
  { label: 'Editorial · The soft shoulder', meta: 'Editorial · This week', href: '/Highlights' },
];
const PIECES = ['Halden square-toe loafer', 'Soft-shoulder blazer', 'Pleated wool trouser', 'Wool overcoat', 'Cropped blazer', 'Knit polo'];

type Results = { designers: typeof DESIGNERS; pieces: string[]; looks: typeof LOOK_SUBJECTS };
type SearchState = { status: 'idle' } | { status: 'loading'; q: string } | { status: 'done'; q: string; results: Results };

function findLocal(q: string): Results {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (s: string) => words.some((w) => s.toLowerCase().includes(w.replace(/^@/, '')));
  return {
    designers: DESIGNERS.filter((d) => hit(d.name) || hit(d.meta)),
    pieces: PIECES.filter(hit),
    looks: LOOK_SUBJECTS.filter((l) => hit(l.label) || hit(l.meta)),
  };
}

/** "Try instead" suggestions: the phrase without its first word, the first word, then a style. */
function suggestionsFor(q: string): string[] {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rest = words.slice(1).join(' ');
  const out = [rest, words[0] ?? '', 'evening'].filter((s) => s && s !== q.trim().toLowerCase());
  return Array.from(new Set(out)).slice(0, 3);
}

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ q?: string | string[] }>();
  const initialQ = Array.isArray(params.q) ? params.q[0] : params.q;

  const [query, setQuery] = useState(initialQ ?? '');
  // A deep-linked ?q= starts in the loading state; the effect below finishes the search.
  const [search, setSearch] = useState<SearchState>(() => (initialQ?.trim() ? { status: 'loading', q: initialQ.trim() } : { status: 'idle' }));
  const [chip, setChip] = useState('All');
  const [follows, setFollows] = useState<Record<string, boolean>>({});
  const [angle, setAngle] = useState(0);

  // Tiles 0 and 4 turn through the six angles every 1.1 s, as in the design.
  useEffect(() => {
    const t = setInterval(() => setAngle((a) => (a + 1) % 6), 1100);
    return () => clearInterval(t);
  }, []);

  // The local "request": results land 600 ms after a search starts.
  useEffect(() => {
    if (search.status !== 'loading') return;
    const q = search.q;
    const t = setTimeout(() => setSearch({ status: 'done', q, results: findLocal(q) }), 600);
    return () => clearTimeout(t);
  }, [search]);

  const runSearch = (q: string) => {
    const trimmed = q.trim();
    setSearch(trimmed ? { status: 'loading', q: trimmed } : { status: 'idle' });
  };

  const tile = (width - 20 - 6) / 3;
  const trend = useMemo(() => TREND.map((t, i) => (t.multi ? { ...t, angle: ANGLES[(angle + i) % 6], active: (angle + i) % 6 } : { ...t, active: -1 })), [angle]);

  return (
    <Screen>
      <ScreenScroll tabBar form>
        <Rise>
          <View style={{ paddingTop: insets.top, paddingLeft: 4, paddingRight: 16, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Press accessibilityLabel="Back to feed" onPress={() => router.navigate('/Main')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="back" size={20} color={color.ink} strokeWidth={1.5} />
            </Press>
            <View style={{ flex: 1, height: 44, borderRadius: 22, backgroundColor: color.field, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14 }}>
              <Icon name="search" size={17} color={color.ink} strokeWidth={1.5} />
              <TextInput
                accessibilityLabel="Search"
                placeholder="Looks, designers, pieces, runways"
                placeholderTextColor={color.placeholder}
                selectionColor={color.oxblood}
                value={query}
                onChangeText={(t) => {
                  setQuery(t);
                  if (!t.trim()) runSearch('');
                }}
                onSubmitEditing={() => runSearch(query)}
                returnKeyType="search"
                autoCorrect={false}
                clearButtonMode="while-editing"
                style={{ flex: 1, padding: 0, fontFamily: font.regular, fontSize: 15, color: color.ink }}
              />
            </View>
          </View>

          {search.status === 'idle' ? (
            <Discover
              width={width}
              tile={tile}
              chip={chip}
              setChip={setChip}
              follows={follows}
              setFollows={setFollows}
              trend={trend}
              onOpen={(href) => router.push(href)}
            />
          ) : search.status === 'loading' ? (
            <SearchLoading />
          ) : (
            <SearchResults
              q={search.q}
              results={search.results}
              onTry={(s) => {
                setQuery(s);
                runSearch(s);
              }}
              onOpen={(href) => router.push(href)}
            />
          )}
        </Rise>
      </ScreenScroll>
      <TabBar />
    </Screen>
  );
}

type Trend = (typeof TREND)[number] & { active: number };

function Discover({
  width,
  tile,
  chip,
  setChip,
  follows,
  setFollows,
  trend,
  onOpen,
}: {
  width: number;
  tile: number;
  chip: string;
  setChip: (c: string) => void;
  follows: Record<string, boolean>;
  setFollows: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  trend: Trend[];
  onOpen: (href: '/Occasion' | '/BuiltLikeMe' | '/Product' | '/Main' | '/Designer') => void;
}) {
  const catW = (width - 32 - 2) / 3;
  return (
    <>
      <Press
        accessibilityRole="link"
        onPress={() => onOpen('/Occasion')}
        style={{ marginTop: 4, marginHorizontal: 16, marginBottom: 14, padding: 14, borderRadius: 14, backgroundColor: color.surface, gap: 4 }}
      >
        <Label color={color.sub}>Wearing it to…</Label>
        <Text size={18} weight={300}>
          Wedding guest · Interview · First date · Art Basel
        </Text>
        <Text size={12} color={color.sub}>
          Search by your event, city and that day’s weather
        </Text>
      </Press>
      <Press
        accessibilityRole="link"
        onPress={() => onOpen('/BuiltLikeMe')}
        style={{ marginHorizontal: 16, marginBottom: 14, minHeight: 48, paddingHorizontal: 14, borderRadius: 24, borderWidth: 1, borderColor: color.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
      >
        {/* Design: one 11 pt tracked line, the › in the same 11 pt type with no gap. */}
        <Label style={{ flexShrink: 1 }}>People built like me · filter by height, size, fit</Label>
        <Label accessible={false}>›</Label>
      </Press>
      <Press
        accessibilityRole="link"
        accessibilityLabel="Sponsored listing: Halden square-toe loafer, $325, in your size 8"
        onPress={() => onOpen('/Product')}
        style={{ marginHorizontal: 16, marginBottom: 14, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: color.line, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <View style={{ width: 56, height: 56, borderRadius: 10, backgroundColor: '#D6D1C8', alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={40} height={24} viewBox="0 0 64 44" aria-hidden>
            <Path d="M6 34 Q6 22 20 22 H34 Q42 22 48 28 L58 32 V38 H6 Z" fill="#3B2C24" />
          </Svg>
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <SponsoredBadge label="Sponsored · in your size" />
          <Text size={14}>Halden square-toe loafer · $325</Text>
          <Text size={12} color={color.sub}>
            Size 8 in stock · 9 of 11 people built like you kept it
          </Text>
        </View>
      </Press>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="radiogroup" accessibilityLabel="Filter" contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingTop: 14 }}>
        {CHIPS.map((c) => (
          <Chip key={c} label={c} caps selected={chip === c} onPress={() => setChip(c)} style={{ height: 36, borderRadius: 18 }} />
        ))}
      </ScrollView>

      <View accessibilityLabel="Trending angles" style={{ paddingTop: 22 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingHorizontal: 16, paddingBottom: 10 }}>
          <Text size={24} weight={300} accessibilityRole="header">
            Trending angles
          </Text>
          <Label letterSpacing={1.5} color={color.sub}>
            This week
          </Label>
        </View>
        <View style={{ marginHorizontal: 10, borderRadius: 16, overflow: 'hidden', flexDirection: 'row', gap: 3 }}>
          {/* Column 1: the first tile spans two rows; the last tile sits below it. */}
          <View style={{ width: tile, gap: 3 }}>
            <TrendTile t={trend[0]} width={tile} height={303} onOpen={onOpen} />
            <TrendTile t={trend[5]} width={tile} height={150} onOpen={onOpen} />
          </View>
          <View style={{ width: tile, gap: 3 }}>
            <TrendTile t={trend[1]} width={tile} height={150} onOpen={onOpen} />
            <TrendTile t={trend[3]} width={tile} height={150} onOpen={onOpen} />
          </View>
          <View style={{ width: tile, gap: 3 }}>
            <TrendTile t={trend[2]} width={tile} height={150} onOpen={onOpen} />
            <TrendTile t={trend[4]} width={tile} height={150} onOpen={onOpen} />
          </View>
        </View>
      </View>

      <View accessibilityLabel="Designers to know" style={{ paddingTop: 26, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink }}>
          <Text size={24} weight={300} accessibilityRole="header">
            Designers to know
          </Text>
          <Label letterSpacing={1.5} color={color.sub}>
            Verified
          </Label>
        </View>
        {DESIGNERS.map((d) => {
          const on = !!follows[d.key];
          return (
            <View key={d.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <Press accessibilityRole="link" accessibilityLabel={`${d.name}, ${d.meta}`} pressScale={1} onPress={() => onOpen('/Designer')} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar initials={d.mono} size={44} bg={d.bg} fg={d.fg} />
                <View style={{ flex: 1 }}>
                  <Text size={15} weight={500}>
                    {d.name}
                  </Text>
                  <Text size={12} color={color.sub}>
                    {d.meta}
                  </Text>
                </View>
              </Press>
              <FollowButton name={d.name} following={on} onToggle={() => setFollows((s) => ({ ...s, [d.key]: !on }))} />
            </View>
          );
        })}
      </View>

      <View accessibilityLabel="Shop by piece" style={{ paddingTop: 26, paddingHorizontal: 16, paddingBottom: 28 }}>
        <Text size={24} weight={300} accessibilityRole="header" style={{ marginBottom: 10 }}>
          Shop by piece
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderWidth: 1, borderColor: color.ink }}>
          {CATS.map((c, i) => (
            <Press
              key={c.label}
              accessibilityRole="link"
              accessibilityLabel={c.label}
              pressScale={0.98}
              onPress={() => onOpen('/Product')}
              style={{
                width: catW,
                alignItems: 'center',
                gap: 6,
                paddingVertical: 14,
                paddingHorizontal: 4,
                borderRightWidth: i % 3 !== 2 ? 1 : 0,
                borderBottomWidth: i < 3 ? 1 : 0,
                borderColor: color.ink,
              }}
            >
              <Svg width={52} height={40} viewBox="0 0 64 48" aria-hidden>
                <Path d={c.icon} fill="none" stroke={color.ink} strokeWidth={1.3} strokeLinejoin="round" />
              </Svg>
              <Label letterSpacing={1.2}>{c.label}</Label>
            </Press>
          ))}
        </View>
      </View>
    </>
  );
}

function TrendTile({ t, width, height, onOpen }: { t: Trend; width: number; height: number; onOpen: (href: '/Main') => void }) {
  const multi = t.active >= 0;
  const look = PAL[t.pal];
  return (
    <Press accessibilityRole="link" accessibilityLabel={multi ? `${t.label}, six angles` : t.label} pressScale={0.98} onPress={() => onOpen('/Main')}>
      <Stage look={look} width={width} height={height} angle={t.angle}>
        {multi ? (
          <>
            <View
              style={{
                position: 'absolute',
                top: 6,
                left: 6,
                height: 22,
                paddingLeft: 3,
                paddingRight: 7,
                borderRadius: 11,
                backgroundColor: 'rgba(255,255,255,.94)',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                shadowColor: '#000',
                shadowOpacity: 0.12,
                shadowRadius: 4,
                shadowOffset: { width: 0, height: 1 },
                elevation: 1,
              }}
            >
              <AngleRing active={t.active} size={16} strokeWidth={2.6} />
              <Label letterSpacing={0.9} weight={600}>
                6
              </Label>
              <Label letterSpacing={0.9}>{ANGLES[t.active]}</Label>
            </View>
            <View style={{ position: 'absolute', left: 5, right: 5, bottom: 5, flexDirection: 'row', gap: 2 }}>
              {ANGLES.map((_, i) => (
                <View key={i} style={{ flex: 1, height: 3, backgroundColor: i === t.active ? color.oxblood : i < t.active ? color.paper : 'rgba(255,255,255,.45)' }} />
              ))}
            </View>
          </>
        ) : (
          <Label letterSpacing={1} style={{ position: 'absolute', top: 8, left: 9 }}>
            {t.label}
          </Label>
        )}
      </Stage>
    </Press>
  );
}

/** Gray shapes where results will be (design/AppStates: loading). */
function SearchLoading() {
  return (
    <View accessibilityLabel="Searching" accessibilityLiveRegion="polite" style={{ paddingHorizontal: 16, paddingTop: 18, gap: 14 }}>
      <Skeleton height={12} width="40%" />
      {[0, 1, 2, 3].map((i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Skeleton height={44} width={44} radius={22} />
          <View style={{ flex: 1, gap: 8 }}>
            <Skeleton height={12} width="70%" />
            <Skeleton height={10} width="45%" />
          </View>
        </View>
      ))}
      <Skeleton height={150} radius={16} style={{ marginTop: 6 }} />
    </View>
  );
}

function SearchResults({ q, results, onTry, onOpen }: { q: string; results: Results; onTry: (s: string) => void; onOpen: (href: '/Designer' | '/Product' | '/Main' | '/Runway' | '/Highlights' | '/AlertSettings') => void }) {
  const total = results.designers.length + results.pieces.length + results.looks.length;
  if (total === 0) {
    return (
      <View accessibilityLiveRegion="polite" style={{ paddingTop: 36, paddingBottom: 18 }}>
        <EmptyState
          glyph="?"
          title={`No results for “${q}”`}
          body="Check the spelling, try fewer words, or search a brand or @creator. You can also save this search and we’ll tell you when it’s tagged."
          actionLabel="Save this search"
          onAction={() => onOpen('/AlertSettings')}
          style={{ flex: 0 }}
        />
        <View style={{ paddingHorizontal: 16, paddingTop: 28 }}>
          <Label letterSpacing={2} color={color.sub}>
            Try instead
          </Label>
          <ChipRow role="list" style={{ marginTop: 6 }}>
            {suggestionsFor(q).map((s) => (
              <Chip key={s} label={s} role="button" size="s" onPress={() => onTry(s)} />
            ))}
          </ChipRow>
        </View>
      </View>
    );
  }
  return (
    <View accessibilityLiveRegion="polite" style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 28 }}>
      <Label color={color.sub}>
        {total} {total === 1 ? 'result' : 'results'} for “{q}”
      </Label>
      {results.designers.length ? (
        <ResultSection title="Designers">
          {results.designers.map((d) => (
            <Press key={d.key} accessibilityRole="link" pressScale={1} onPress={() => onOpen('/Designer')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <Avatar initials={d.mono} size={44} bg={d.bg} fg={d.fg} />
              <View style={{ flex: 1 }}>
                <Text size={15} weight={500}>
                  {d.name}
                </Text>
                <Text size={12} color={color.sub}>
                  {d.meta}
                </Text>
              </View>
              <Icon name="chevronRight" size={16} color={color.sub} />
            </Press>
          ))}
        </ResultSection>
      ) : null}
      {results.pieces.length ? (
        <ResultSection title="Pieces">
          {results.pieces.map((p) => (
            <Press key={p} accessibilityRole="link" pressScale={1} onPress={() => onOpen('/Product')} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <Text size={15} style={{ flex: 1 }}>
                {p}
              </Text>
              <Icon name="chevronRight" size={16} color={color.sub} />
            </Press>
          ))}
        </ResultSection>
      ) : null}
      {results.looks.length ? (
        <ResultSection title="Looks, runways and editorial">
          {results.looks.map((l) => (
            <Press key={l.label} accessibilityRole="link" pressScale={1} onPress={() => onOpen(l.href)} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text size={15}>{l.label}</Text>
                <Text size={12} color={color.sub}>
                  {l.meta}
                </Text>
              </View>
              <Icon name="chevronRight" size={16} color={color.sub} />
            </Press>
          ))}
        </ResultSection>
      ) : null}
    </View>
  );
}

function ResultSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ paddingTop: 18 }}>
      <Label weight={500} letterSpacing={1.5} accessibilityRole="header" style={{ paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: color.ink }}>
        {title}
      </Label>
      {children}
    </View>
  );
}
