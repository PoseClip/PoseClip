import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, TabBar, Press, AngleRing, ANGLES, ErrorState } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import {
  FeedMasthead,
  StageBackdrop,
  FigureFill,
  PieceHotspots,
  PieceCard,
  ActionRail,
  CaptionBlock,
  LookbookSheet,
  LookbookToast,
  ShareSheet,
  FeedSkeleton,
  FeedEmpty,
  useFeedLayout,
  useFeedLooks,
  useAngleCycle,
  earnsCommission,
  formatCount,
  SAMPLE_ISSUE,
} from '@/components/feed';

/**
 * Feed 1 · Pose (design/Main.dc.html).
 * The full-bleed magazine cover: masthead, the hero figure with tappable piece
 * hotspots and the piece-details card, the right-hand action rail, the creator
 * caption block, and the Save-to-lookbook and Share sheets.
 *
 * Routes reached through shared pieces on this screen (for scripts/check-routes.mjs):
 * FeedMasthead → '/Runway' '/Highlights' '/LiveNow' '/Search' · TabBar → '/Capture' '/Highlights' '/Profile'.
 */
export default function MainScreen() {
  const router = useRouter();
  const { fromTop, fromBottom, height, compact, stageHeight } = useFeedLayout();
  const feed = useFeedLooks();
  const look = feed.looks[0];

  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [lbOpen, setLbOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [a] = useAngleCycle(true, 1100);

  if (feed.loading || feed.error || !look) {
    return (
      <Screen>
        <FeedMasthead active="pose" issue={SAMPLE_ISSUE} searchHref="/Search" />
        {feed.loading ? (
          <FeedSkeleton style={{ paddingTop: 12, paddingBottom: fromBottom(84) + 12 }} />
        ) : feed.error ? (
          <ErrorState what="the feed" onRetry={feed.retry} style={{ paddingBottom: fromBottom(84) }} />
        ) : (
          <FeedEmpty actionHref="/Capture" style={{ paddingBottom: fromBottom(84) }} />
        )}
        <TabBar active="feed" />
      </Screen>
    );
  }

  const pieces = look.pieces;
  const idx = pieces.findIndex((p) => p.id === sel);
  const go = (d: number) => setSel(pieces[(Math.max(idx, 0) + d + pieces.length) % pieces.length].id);
  const likes = formatCount(look.likes + (liked ? 100 : 0));

  return (
    <Screen background={color.stone}>
      <StageBackdrop floorHeight="30%" />

      <Hero style={{ position: 'absolute', top: fromTop(194), height: stageHeight, left: 0, right: 0 }}>
        <FigureFill angle={look.angle} hands hair="#141210" jacket={look.jacket} shirt={look.shirt} trouser={look.trouser} skin={look.skin} />
      </Hero>

      <FeedMasthead active="pose" issue={SAMPLE_ISSUE} searchHref="/Search" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* The column is 130 wide, but the angles pill is nowrap and may overflow it, as in the design. */}
      <Rise style={{ position: 'absolute', left: 16, top: fromTop(240), alignItems: 'flex-start', gap: 6 }}>
        <Label letterSpacing={1.5} style={{ width: 130 }}>
          {look.number}
        </Label>
        <Display accessibilityRole="header" style={{ width: 130 }}>
          {look.title}
        </Display>
        <Press
          accessibilityRole="link"
          accessibilityLabel="Six angles. Open the angle view."
          onPress={() => router.push('/Angles')}
          style={{ alignSelf: 'flex-start', marginTop: 4, height: 32, paddingLeft: 5, paddingRight: 10, borderRadius: 15, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 6, zIndex: 3 }}
        >
          <AngleRing active={a} onDark size={20} />
          <Label letterSpacing={1} weight={600} color={color.paper} numberOfLines={1}>
            6 angles
          </Label>
          <Label letterSpacing={1} color={color.paper} numberOfLines={1} style={{ opacity: 0.7 }}>
            {ANGLES[a]}
          </Label>
        </Press>
        <Text size={11} lineHeight={1.4} color="#2E2E2B" style={{ width: 130 }}>
          {look.summary}
        </Text>
      </Rise>

      {!compact ? (
        <Press accessibilityRole="link" onPress={() => router.push('/Runway')} style={{ position: 'absolute', right: 16, top: fromTop(236), width: 96 }}>
          <Label letterSpacing={1.2} lineHeight={1.5} align="right">
            Also inside
          </Label>
          <Text size={13} weight={500} letterSpacing={0.3} lineHeight={1.5} align="right">
            Maison Verre on the FW26 runway →
          </Text>
        </Press>
      ) : null}

      <PieceHotspots pieces={pieces} selectedId={sel} onSelect={setSel} style={{ top: fromTop(194), height: stageHeight }} />

      {sel === null ? (
        <View pointerEvents="none" style={{ position: 'absolute', left: 16, top: fromTop(432), height: 28, paddingHorizontal: 10, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.75)', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color.ink }} />
          <Label letterSpacing={1}>Tap a piece</Label>
        </View>
      ) : null}

      <ActionRail
        style={{ position: 'absolute', right: 8, top: height - 452 }}
        actions={[
          { kind: 'fire', pressed: liked, onPress: () => setLiked((v) => !v), count: likes, activeColor: color.warning },
          { kind: 'comments', href: '/Comments', count: String(look.comments) },
          { kind: 'save', onPress: () => setLbOpen(true), saved: !!toast },
          { kind: 'share', onPress: () => setShareOpen(true) },
        ]}
      />

      <CaptionBlock
        style={{ position: 'absolute', left: 16, right: 16, bottom: fromBottom(92) }}
        creator={look.creator}
        following={following}
        onToggleFollow={() => setFollowing((v) => !v)}
        caption={look.caption}
        mentions={look.mentions}
        chips={look.chips}
        earnsCommission={earnsCommission(look)}
        next={{ href: '/Look', accessibilityLabel: 'Next: photos' }}
      />

      {idx >= 0 ? (
        <PieceCard
          piece={pieces[idx]}
          index={idx + 1}
          total={pieces.length}
          onClose={() => setSel(null)}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          viewHref="/Product"
          bagHref="/Bag"
          designerHref="/Designer"
          attributedCreator={look.creator.handle}
          bottom={fromBottom(90)}
        />
      ) : null}

      <TabBar active="feed" />

      {toast && !lbOpen ? <LookbookToast message={toast} onChange={() => setLbOpen(true)} bottom={fromBottom(124)} /> : null}
      <LookbookSheet
        visible={lbOpen}
        lookId={look.id}
        onClose={() => setLbOpen(false)}
        onDone={(t) => {
          setToast(t);
          setLbOpen(false);
        }}
      />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share look" messageHref="/NewMessage" />
    </Screen>
  );
}
