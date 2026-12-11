import React, { MutableRefObject, useEffect, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Figure, Press } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Flame, SHOE, ShoeGlyph } from './glyphs';
import { PillToggle } from './PillToggle';
import { COLLECTION, COMING_SOON_SECONDS, FEATURE_SIZES, NEW_DROPS, ROTATION, WAITING, WORN_LOOKS } from './sample';

/**
 * The nine pages of the storefront magazine (design/Storefront.dc.html).
 * Every page fills the screen; content starts 41 pt under the top inset
 * (the design's 100 pt on a 59 pt island) and large blocks scale down on
 * phones shorter than 844 pt so nothing slides under the floating bar.
 */
export function usePageMetrics() {
  const insets = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  // Page content starts 46 pt below the top chrome (design: chrome at 54, content at 100), so it
  // follows the chrome's 8 pt floor when there is no top inset and the two never overlap.
  return { top: Math.max(insets.top - 5, 8) + 46, vs: Math.min(1, height / 844), insets, width, height };
}

const fill = { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 } as const;

/** A Figure sized to the box it sits in. */
function FitFigure(props: Omit<React.ComponentProps<typeof Figure>, 'height'>) {
  const [h, setH] = useState(0);
  return (
    <View style={{ flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'flex-end' }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 ? <Figure {...props} height={h} /> : null}
    </View>
  );
}

/** 01 · Cover: the hero figure, issue masthead and the edit. */
export function StorefrontHero() {
  const { top, insets } = usePageMetrics();
  return (
    <View style={[fill, { backgroundColor: color.stone }]}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '30%', backgroundColor: color.darkStage }} />
      <Hero style={{ position: 'absolute', top: top + 132, bottom: insets.bottom + 176, left: 40, right: 0, alignItems: 'center' }}>
        <FitFigure angle="Walk" jacket={color.ink} trouser={color.ink} shirt="#D9AE90" skin="#D9AE90" shoe={color.sand} />
      </Hero>
      <Rise style={{ position: 'absolute', top, left: 0, right: 0, alignItems: 'center' }}>
        <Label letterSpacing={2.2}>Storefront · Issue 04</Label>
        <Text size={40} weight={500} letterSpacing={8} lineHeight={1} accessibilityRole="header" style={{ marginTop: 6, paddingLeft: 8 }}>
          LUNE ATELIER
        </Text>
        <Label letterSpacing={2.4} color="#3F3F3C" style={{ marginTop: 6 }}>
          Lisbon · Shoes since 2016
        </Label>
      </Rise>
      <View style={{ position: 'absolute', left: 18, top: top + 152, width: 120, gap: 14 }}>
        <View>
          <Label letterSpacing={1.5}>The edit</Label>
          <Text size={26} weight={300} lineHeight={1.05}>
            Winter, square-toed
          </Text>
        </View>
        <View>
          <Label letterSpacing={1.5}>Inside</Label>
          <Text size={14} lineHeight={1.3}>
            {'12 pieces\n214 looks\n1 maker’s story'}
          </Text>
        </View>
      </View>
      <Text size={13} color={color.paper} style={{ position: 'absolute', left: 18, bottom: insets.bottom + 118 }}>
        Tap to turn the page →
      </Text>
    </View>
  );
}

/** 02 · The piece of the season. */
export function FeaturePage() {
  const { vs } = usePageMetrics();
  const heroH = Math.round(470 * vs);
  return (
    <View style={[fill, { backgroundColor: color.paper }]}>
      <View style={{ height: heroH, backgroundColor: color.stone, overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '34%', backgroundColor: color.darkStage }} />
        <Text size={120} weight={300} lineHeight={0.8} color="rgba(26,26,26,.12)" accessible={false} style={{ position: 'absolute', top: 70 * vs, left: 20 }}>
          01
        </Text>
        <Hero style={{ position: 'absolute', left: 30, top: 150 * vs }}>
          <ShoeGlyph d="M4 34 Q4 20 20 20 H34 Q43 20 49 27 L60 31 V38 H4 Z M18 25 H34 M4 38 H60" width={330 * vs} height={250 * vs} fill={color.sand} strokeWidth={0.8} />
        </Hero>
      </View>
      <Rise style={{ marginTop: 20, marginHorizontal: 20, gap: 8 }}>
        <Label letterSpacing={1.8} color={color.sub}>
          The piece of the season
        </Label>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <Display size={32} accessibilityRole="header" style={{ flexShrink: 1 }}>
            Square-toe loafer
          </Display>
          <Text size={22}>$325</Text>
        </View>
        <Text size={14} lineHeight={1.5} color={color.body}>
          Cream calf, stacked heel, hand-finished in Lisbon. The shoe in Noor’s Cream Tailoring look.
        </Text>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 4 }} accessibilityLabel="Sizes 36 to 40, 40 sold out">
          {FEATURE_SIZES.map((z) => (
            <View
              key={z.n}
              accessible={false}
              style={{
                width: 44,
                height: 38,
                borderRadius: 8,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: z.state === 'chosen' ? color.ink : 'transparent',
                borderWidth: z.state === 'chosen' ? 0 : 1,
                borderStyle: z.state === 'out' ? 'dashed' : 'solid',
                borderColor: color.lineStrong,
              }}
            >
              <Text size={13} color={z.state === 'chosen' ? color.paper : z.state === 'out' ? '#8E8E88' : color.ink}>
                {z.n}
              </Text>
            </View>
          ))}
        </View>
      </Rise>
    </View>
  );
}

/** 03 · Worn in 214 looks: a 2 × 2 spread of creator looks, each opening the feed. */
export function WornPage() {
  const { top, vs, width } = usePageMetrics();
  const router = useRouter();
  const tileW = (width - 3) / 2;
  return (
    <View style={[fill, { backgroundColor: color.paper }]}>
      <View style={{ position: 'absolute', top, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Display size={32} lineHeight={1.2} accessibilityRole="header">
          Worn in 214 looks
        </Display>
        <Label letterSpacing={1.5} color={color.sub}>
          Spread
        </Label>
      </View>
      <View style={{ position: 'absolute', top: top + 56, left: 0, right: 0, flexDirection: 'row', flexWrap: 'wrap', gap: 3 }}>
        {WORN_LOOKS.map((x) => (
          <Press key={x.by} accessibilityRole="link" accessibilityLabel={`Look by ${x.by}`} pressScale={0.98} onPress={() => router.push('/Main')} style={{ width: tileW, height: 260 * vs, backgroundColor: x.bg, overflow: 'hidden' }}>
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '17%', backgroundColor: color.darkStage }} />
            <View style={{ position: 'absolute', left: 0, right: 0, top: '9%', bottom: '5%' }}>
              <FitFigure jacket={x.jacket} trouser={x.trouser} skin={x.skin} shoe={color.sand} />
            </View>
            <Text size={11} color={color.paper} style={{ position: 'absolute', left: 10, bottom: 8 }}>
              @{x.by}
            </Text>
          </Press>
        ))}
      </View>
    </View>
  );
}

/** 04 · The maker: the workshop story and the founder's quote. */
export function MakerPage() {
  const { top } = usePageMetrics();
  return (
    <View style={[fill, { backgroundColor: color.field }]}>
      <Rise style={{ position: 'absolute', top, left: 20, right: 20, gap: 16 }}>
        <Label letterSpacing={1.8} color={color.sub}>
          The maker
        </Label>
        <Text size={40} weight={300} lineHeight={1.02} accessibilityRole="header">
          {'One workshop,\neleven pairs\nof hands.'}
        </Text>
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'flex-start' }}>
          <View style={{ width: 130, height: 180, backgroundColor: color.stone, overflow: 'hidden', alignItems: 'center' }} accessible={false}>
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '20%', backgroundColor: color.darkStage }} />
            <View style={{ position: 'absolute', top: -16 }}>
              <Figure height={360} jacket="#BFD8D2" shirt="#BFD8D2" skin="#8A5A3C" />
            </View>
          </View>
          <Text size={14} lineHeight={1.55} color={color.body} style={{ flex: 1 }}>
            Lune Atelier began as a repair bench behind a Lisbon tram stop. Every pair is still lasted, stitched and finished in that same street.
          </Text>
        </View>
        <Text size={24} weight={300} lineHeight={1.25} style={{ marginTop: 6, paddingTop: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
          “A shoe should look as good from the back as it does from the front.”
        </Text>
        <Label letterSpacing={1.5} color={color.sub}>
          Inês Duarte, founder
        </Label>
      </Rise>
    </View>
  );
}

/** 05 · The collection: a ruled 2-column grid of pieces, each opening its product page. */
export function PieceGrid() {
  const { top } = usePageMetrics();
  const router = useRouter();
  return (
    <View style={[fill, { backgroundColor: color.paper }]}>
      <Rise style={{ position: 'absolute', top, left: 20, right: 20, gap: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Display size={32} lineHeight={1.2} accessibilityRole="header">
            The collection
          </Display>
          <Label letterSpacing={1.5} color={color.sub}>
            12 pieces
          </Label>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderWidth: 1, borderColor: color.ink }}>
          {COLLECTION.map((p, i) => (
            <Press
              key={p.name}
              accessibilityRole="link"
              accessibilityLabel={`${p.name}, ${p.price}, rated ${p.rating.replace('★ ', '')}, ${p.heat} heat`}
              pressScale={0.98}
              onPress={() => router.push('/Product')}
              style={{ width: '50%', gap: 2, paddingVertical: 10, paddingHorizontal: 12, borderRightWidth: i % 2 === 0 ? 1 : 0, borderBottomWidth: i < 4 ? 1 : 0, borderColor: color.ink }}
            >
              <View style={{ alignSelf: 'center', marginVertical: 6 }}>
                <ShoeGlyph d={p.icon} width={76} height={57} />
              </View>
              <Text size={14} weight={500} numberOfLines={1}>
                {p.name}
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
                  <Text size={12} color={color.body}>
                    {p.rating} ·
                  </Text>
                  <Flame />
                  <Text size={12} color={color.body}>
                    {p.heat}
                  </Text>
                </View>
                <Text size={12} weight={500}>
                  {p.price}
                </Text>
              </View>
            </Press>
          ))}
        </View>
      </Rise>
    </View>
  );
}

/** 06 · Heavy rotation: the four most-worn pieces with a wear bar and heat level. */
export function RotationPage() {
  const { top } = usePageMetrics();
  const router = useRouter();
  return (
    <View style={[fill, { backgroundColor: color.paper }]}>
      <Rise style={{ position: 'absolute', top, left: 20, right: 20, gap: 6 }}>
        <Label letterSpacing={1.8} color={color.sub}>
          Most worn this month
        </Label>
        <Text size={40} weight={300} lineHeight={1} accessibilityRole="header">
          Heavy rotation
        </Text>
        <View style={{ marginTop: 14, borderTopWidth: 1, borderTopColor: color.ink }}>
          {ROTATION.map((h) => (
            <Press
              key={h.n}
              accessibilityRole="link"
              accessibilityLabel={`${h.n}, ${h.name}, ${h.price}, ${h.worn} looks, rated ${h.rating}, ${h.level}, ${h.fit}`}
              pressScale={0.98}
              onPress={() => router.push('/Product')}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}
            >
              <Text size={40} weight={300} lineHeight={1} style={{ width: 44 }}>
                {h.n}
              </Text>
              <View style={{ width: 64, height: 64, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
                <ShoeGlyph d={h.icon} width={50} height={38} strokeWidth={1.3} />
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 6 }}>
                  <Text size={15} weight={500} numberOfLines={1} style={{ flexShrink: 1 }}>
                    {h.name}
                  </Text>
                  <Text size={14}>{h.price}</Text>
                </View>
                <View style={{ height: 3, backgroundColor: color.line }}>
                  <View style={{ height: 3, width: `${h.pct}%`, backgroundColor: color.ink }} />
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, alignItems: 'center' }}>
                  <Text size={11} color={color.body}>
                    {h.worn} looks
                  </Text>
                  <Text size={11} color={color.body}>
                    ★ {h.rating}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 1 }}>
                    {[0, 1, 2].map((k) => (
                      <Flame key={k} on={k < h.flames} />
                    ))}
                    <Text size={11} weight={600} color={color.oxblood} style={{ marginLeft: 3 }}>
                      {h.level}
                    </Text>
                  </View>
                  <Text size={11} color={color.body}>
                    {h.fit}
                  </Text>
                </View>
              </View>
            </Press>
          ))}
        </View>
      </Rise>
    </View>
  );
}

/** One "Just dropped" card: toned photo block, NEW badge, name, price and heat. */
export function DropCard({ drop, onPress, height }: { drop: (typeof NEW_DROPS)[number]; onPress: () => void; height: number }) {
  return (
    <Press accessibilityRole="link" accessibilityLabel={`New: ${drop.name}, ${drop.price}, ${drop.likes} heat, ${drop.note}`} pressScale={0.98} onPress={onPress} style={{ flex: 1, gap: 8, backgroundColor: color.paper, paddingBottom: 12 }}>
      <View style={{ height, backgroundColor: color.stone, overflow: 'hidden', alignItems: 'center' }}>
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '28%', backgroundColor: color.darkStage }} />
        <View style={{ position: 'absolute', top: height * 0.52 - 56 }}>
          <ShoeGlyph d={drop.icon} width={150} height={113} fill={drop.fill} strokeWidth={0.9} />
        </View>
        <View style={{ position: 'absolute', top: 10, left: 10, height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: color.ink, justifyContent: 'center' }}>
          <Label letterSpacing={1.2} color={color.paper}>
            New
          </Label>
        </View>
      </View>
      <View style={{ paddingHorizontal: 10, gap: 2 }}>
        <Text size={15} weight={500}>
          {drop.name}
        </Text>
        <Text size={13}>{drop.price}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Flame size={12} strokeWidth={1.6} />
          <Text size={11} color={color.sub} style={{ flexShrink: 1 }}>
            {drop.likes} · {drop.note}
          </Text>
        </View>
      </View>
    </Press>
  );
}

/** 07 · New releases. */
export function ReleasesPage() {
  const { top, vs } = usePageMetrics();
  const router = useRouter();
  return (
    <View style={[fill, { backgroundColor: color.field }]}>
      <View style={{ position: 'absolute', top, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <View style={{ gap: 6 }}>
          <Label letterSpacing={1.8} color={color.sub}>
            New releases
          </Label>
          <Text size={40} weight={300} lineHeight={1} accessibilityRole="header">
            Just dropped
          </Text>
        </View>
        <Text size={11} color={color.sub}>
          Nov 20
        </Text>
      </View>
      <Hero style={{ position: 'absolute', top: top + 66, left: 12, right: 12, flexDirection: 'row', gap: 8 }}>
        {NEW_DROPS.map((d) => (
          <DropCard key={d.name} drop={d} height={300 * vs} onPress={() => router.push('/Product')} />
        ))}
      </Hero>
    </View>
  );
}

/** Live "Days · Hours · Min : Sec" countdown. `elapsed` keeps time spent on the page between visits. */
function Countdown({ elapsed }: { elapsed: MutableRefObject<number> }) {
  const [left, setLeft] = useState(COMING_SOON_SECONDS - elapsed.current);
  useEffect(() => {
    const t = setInterval(() => {
      elapsed.current += 1;
      setLeft(Math.max(0, COMING_SOON_SECONDS - elapsed.current));
    }, 1000);
    return () => clearInterval(t);
  }, [elapsed]);
  const p2 = (n: number) => String(n).padStart(2, '0');
  const cells = [
    { v: String(Math.floor(left / 86400)), l: 'Days' },
    { v: p2(Math.floor((left % 86400) / 3600)), l: 'Hours' },
    { v: `${p2(Math.floor((left % 3600) / 60))}:${p2(left % 60)}`, l: 'Min : Sec' },
  ];
  return (
    <View style={{ flexDirection: 'row', gap: 8 }} accessible accessibilityLabel={`Drops in ${cells[0].v} days, ${cells[1].v} hours`}>
      {cells.map((c) => (
        <View key={c.l} style={{ width: 84, paddingVertical: 10, borderWidth: 1, borderColor: '#3E3E3A', alignItems: 'center' }}>
          <Text size={30} weight={300} color={color.paper} lineHeight={1.2}>
            {c.v}
          </Text>
          <Label letterSpacing={1.5} color={color.darkText}>
            {c.l}
          </Label>
        </View>
      ))}
    </View>
  );
}

/** 08 · Coming soon: the Spring mule, a countdown and Notify me at launch. */
export function ComingSoonPage({ notify, onToggleNotify, elapsed }: { notify: boolean; onToggleNotify: () => void; elapsed: MutableRefObject<number> }) {
  const { top } = usePageMetrics();
  return (
    <View style={[fill, { backgroundColor: color.darkSurface }]}>
      <Rise style={{ position: 'absolute', top, left: 24, right: 24, alignItems: 'center', gap: 12 }}>
        <Label letterSpacing={2.2} color="#C9C9C3">
          Coming soon
        </Label>
        <Text size={40} weight={300} lineHeight={1.02} color={color.paper} align="center" accessibilityRole="header">
          {'The Spring\nmule'}
        </Text>
        <View style={{ marginVertical: 10 }}>
          <ShoeGlyph d={SHOE.mule} width={250} height={190} stroke={color.paper} strokeWidth={0.9} dash="2 1.6" />
        </View>
        <Countdown elapsed={elapsed} />
        <Text size={13} color="#C9C9C3" align="center">
          Drops March · {notify ? WAITING.after : WAITING.before} people waiting
        </Text>
        <PillToggle on={notify} onLabel="✓ We’ll tell you first" offLabel="Notify me at launch" onPress={onToggleNotify} style={{ marginTop: 4 }} />
      </Rise>
    </View>
  );
}

/** 09 · Back cover: follow, message the maker, read again. */
export function BackCoverPage({ follow, onToggleFollow, onRestart }: { follow: boolean; onToggleFollow: () => void; onRestart: () => void }) {
  const router = useRouter();
  return (
    <View style={[fill, { backgroundColor: color.darkSurface, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 }]}>
      <Rise style={{ alignItems: 'center', gap: 16 }}>
        <View accessible={false} style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: color.sand, alignItems: 'center', justifyContent: 'center' }}>
          <Text size={22}>LA</Text>
        </View>
        <Text size={30} weight={500} letterSpacing={6} color={color.paper} align="center" accessibilityRole="header">
          LUNE ATELIER
        </Text>
        <Text size={14} lineHeight={1.5} color="#C9C9C3" align="center">
          Follow for the next issue: new pieces, runway clips and the looks they end up in.
        </Text>
        <PillToggle on={follow} onLabel="Following" offLabel="Follow Lune Atelier" onPress={onToggleFollow} style={{ paddingHorizontal: 28 }} />
        <Press accessibilityRole="link" onPress={() => router.push('/Chat')} style={{ height: 44, justifyContent: 'center' }}>
          <Label letterSpacing={2} color={color.paper} style={{ textDecorationLine: 'underline' }}>
            Message the maker
          </Label>
        </Press>
        <Press onPress={onRestart} style={{ height: 44, paddingHorizontal: 12, justifyContent: 'center' }}>
          <Label letterSpacing={2} color={color.darkText}>
            ↺ Read again
          </Label>
        </Press>
      </Rise>
    </View>
  );
}
