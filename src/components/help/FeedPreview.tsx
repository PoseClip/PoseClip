import React from 'react';
import { View } from 'react-native';
import { TabBar, AngleRing, ANGLES, Press } from '@/ui';
import { Hero } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FeedMasthead, StageBackdrop, FigureFill, PieceHotspots, ActionRail, CaptionBlock, useFeedLayout, formatCount, SAMPLE_LOOKS, SAMPLE_ISSUE, STAGE } from '@/components/feed';
import { CoachTarget, useReportRect } from './CoachOverlay';

/**
 * A still of the Pose feed (design/CoachFeed.dc.html's inert copy of Main) for the
 * feed tour to point at. Nothing in it is tappable or read by VoiceOver; the
 * coach-mark targets `dot`, `chip`, `heat` and `plus` are reported to the overlay.
 */
export function FeedPreview() {
  const { fromTop, fromBottom, height, width, compact, tabH, stageHeight } = useFeedLayout();
  const look = SAMPLE_LOOKS[0];
  const stageTop = fromTop(STAGE.top);
  const scale = stageHeight / STAGE.height;
  const stageLeft = (width - STAGE.width * scale) / 2;
  const blazer = look.pieces.find((p) => p.id === 'blazer') ?? look.pieces[0];
  const [bx, by, bw, bh] = blazer.box;

  // The hotspot dot (design hole 176,320 40×40 = the blazer's center), the fire button and count on the rail, and the + in the tab bar.
  useReportRect('dot', { x: stageLeft + (bx + bw / 2) * scale - 20, y: stageTop + (by + bh / 2 - STAGE.top) * scale - 20, w: 40, h: 40, r: 20 });
  useReportRect('heat', { x: width - 56, y: fromTop(356), w: 52, h: 64, r: 16 });
  useReportRect('plus', { x: width / 2 - 28, y: height - tabH - 12, w: 56, h: 56, r: 28 });

  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: color.stone }}>
      <StageBackdrop floorHeight="30%" />
      {/* This still's figure starts higher than Main's: inset 150px 0 236px 0. */}
      <Hero style={{ position: 'absolute', top: fromTop(150), height: stageHeight + STAGE.top - 150, left: 0, right: 0 }}>
        <FigureFill angle={look.angle} hands hair="#141210" jacket={look.jacket} shirt={look.shirt} trouser={look.trouser} skin={look.skin} />
      </Hero>
      <FeedMasthead active="pose" issue={SAMPLE_ISSUE} style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <View style={{ position: 'absolute', left: 16, top: fromTop(196), alignItems: 'flex-start', gap: 6 }}>
        <Label letterSpacing={1.5} style={{ width: 130 }}>
          {look.number}
        </Label>
        <Display style={{ width: 130 }}>{look.title}</Display>
        <CoachTarget id="chip" pad={{ x: 6, y: 5 }} r={21} style={{ alignSelf: 'flex-start', marginTop: 4 }}>
          <Press pressScale={1} style={{ height: 32, paddingLeft: 5, paddingRight: 10, borderRadius: 15, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <AngleRing active={0} onDark size={20} />
            <Label letterSpacing={1} weight={600} color={color.paper} numberOfLines={1}>
              6 angles
            </Label>
            <Label letterSpacing={1} color={color.paper} numberOfLines={1} style={{ opacity: 0.7 }}>
              {ANGLES[0]}
            </Label>
          </Press>
        </CoachTarget>
        <Text size={11} lineHeight={1.4} color="#2E2E2B" style={{ width: 130 }}>
          {look.summary}
        </Text>
      </View>

      {!compact ? (
        <View style={{ position: 'absolute', right: 16, top: fromTop(200), width: 96 }}>
          <Label letterSpacing={1.2} lineHeight={1.5} align="right">
            Also inside
          </Label>
          <Text size={13} weight={500} letterSpacing={0.3} lineHeight={1.5} align="right">
            Maison Verre on the FW26 runway →
          </Text>
        </View>
      ) : null}

      <PieceHotspots pieces={look.pieces} selectedId={null} onSelect={() => {}} style={{ top: stageTop, height: stageHeight }} />

      <View style={{ position: 'absolute', left: 16, top: fromTop(336), height: 28, paddingHorizontal: 10, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.75)', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color.ink }} />
        <Label letterSpacing={1}>Tap a piece</Label>
      </View>

      <ActionRail
        style={{ position: 'absolute', right: 8, top: fromTop(360) }}
        actions={[
          { kind: 'fire', pressed: false, onPress: () => {}, count: formatCount(look.likes), activeColor: color.warning },
          { kind: 'comments', href: '/Comments', count: String(look.comments) },
          { kind: 'save', onPress: () => {} },
          { kind: 'share', onPress: () => {} },
        ]}
      />

      <CaptionBlock
        style={{ position: 'absolute', left: 16, right: 16, bottom: fromBottom(92) }}
        creator={look.creator}
        following={false}
        followOutline
        onToggleFollow={() => {}}
        caption={look.caption}
        mentions={look.mentions}
        chips={look.chips}
        next={{ href: '/Look', accessibilityLabel: 'Next: photos' }}
      />

      <TabBar active="feed" />
    </View>
  );
}
