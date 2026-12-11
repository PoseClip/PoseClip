import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, TabBar, Press, ErrorState, EmptyState } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ActionRail, LookbookSheet, LookbookToast, ShareSheet, FeedSkeleton, useFeedLayout } from '@/components/feed';
import { useListLoad } from '@/components/profile';
import { FeedTypeNav, RunwayBackdrop, WalkFigure, RunwayCard, PriceTagRow, ClipScrubber, SoundButton } from '@/components/runway';

/**
 * Feed 4 · Runway (design/Runway.dc.html).
 * A dark full-bleed runway clip: Maison Verre FW26, the model walking toward the
 * camera (a step every 420 ms, 40 steps a clip), the fire/comments/save/share rail,
 * two price tags, play/pause with a progress line and "Shop this runway look".
 *
 * Search params: `state=loading|empty|error` previews the list states.
 *
 * Routes reached through shared pieces on this screen (for scripts/check-routes.mjs):
 * FeedTypeNav → '/Main' '/Highlights' · TabBar → '/Main' '/Capture' '/Highlights' '/Profile'.
 */
const STEP_MS = 420;
const STEPS = 40;
const CLIP_SECONDS = 48;

const CLIP = {
  id: 'runway-mv-fw26-07',
  eyebrow: 'Runway clip · Paris · FW26',
  designer: 'Maison Verre',
  total: 32,
  model: 'ava.lune',
  tags: ['Oxblood coat $1,450', 'Wool trouser $410'],
  shopTotal: '$1,860',
  comments: '1.9k',
  figure: { jacket: '#6E1E24', shirt: '#151515', trouser: '#1E1E1E', shoe: '#0E0E0E', skin: '#D9AE90' },
};

export default function RunwayScreen() {
  const router = useRouter();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const { insets, fromBottom, height } = useFeedLayout();
  const { status, retry } = useListLoad(1, state, 600);

  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(true);
  const [fired, setFired] = useState(false);
  const [lbOpen, setLbOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (!playing || status !== 'ready') return;
    const t = setInterval(() => setStep((s) => (s + 1) % STEPS), STEP_MS);
    return () => clearInterval(t);
  }, [playing, status]);

  const k = step % 20;
  const scale = 0.62 + k * 0.022;
  const lookNum = step < 20 ? '07' : '08';
  const secs = 8 + step;
  const time = `0:${String(secs).padStart(2, '0')} / 0:${CLIP_SECONDS}`;

  const header = (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top, paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <FeedTypeNav active="runway" onDark />
        <SoundButton on={sound} onToggle={() => setSound((v) => !v)} style={{ marginRight: -12 }} />
      </View>
      {status === 'ready' ? (
        <Rise style={{ marginTop: 14 }}>
          <RunwayCard eyebrow={CLIP.eyebrow} designer={CLIP.designer} designerHref="/Designer" meta={`Look ${lookNum} / ${CLIP.total} · walked by ${CLIP.model}`} />
        </Rise>
      ) : null}
    </View>
  );

  if (status !== 'ready') {
    return (
      <Screen dark background="#0C0C0B">
        <RunwayBackdrop />
        <View style={{ flex: 1, paddingTop: insets.top + 50, paddingBottom: fromBottom(84) }}>
          {status === 'loading' ? (
            <FeedSkeleton dark style={{ paddingTop: 12 }} />
          ) : status === 'error' ? (
            <View style={{ flex: 1, marginHorizontal: 12, borderRadius: 16, backgroundColor: color.paper }}>
              <ErrorState what="the runway" onRetry={retry} />
            </View>
          ) : (
            <View style={{ flex: 1, marginHorizontal: 12, borderRadius: 16, backgroundColor: color.paper }}>
              <EmptyState glyph="▭" title="No runway clips yet" body="Shows from the houses you follow land here as they walk." actionLabel="Browse looks" onAction={() => router.navigate('/Main')} />
            </View>
          )}
        </View>
        {header}
        <TabBar active="runway" />
      </Screen>
    );
  }

  return (
    <Screen dark background="#0C0C0B">
      <RunwayBackdrop />

      <Hero style={{ position: 'absolute', left: 0, right: 0, bottom: fromBottom(190), height: 460, alignItems: 'center', justifyContent: 'flex-end' }}>
        <WalkFigure height={460} scale={scale} flip={step % 2 === 1} {...CLIP.figure} />
      </Hero>

      {header}

      <ActionRail
        onDark
        style={{ position: 'absolute', right: 8, top: height - 424 }}
        actions={[
          { kind: 'fire', pressed: fired, onPress: () => setFired((v) => !v), count: fired ? '48,201' : '48.2k', activeColor: color.warning },
          { kind: 'comments', href: '/Comments', count: CLIP.comments },
          { kind: 'save', onPress: () => setLbOpen(true), saved: !!toast },
          { kind: 'share', onPress: () => setShareOpen(true) },
        ]}
      />

      <Rise style={{ position: 'absolute', left: 16, right: 16, bottom: fromBottom(92), gap: 12 }}>
        <PriceTagRow labels={CLIP.tags} />
        <ClipScrubber playing={playing} onTogglePlay={() => setPlaying((v) => !v)} progress={step / STEPS} time={time} />
        <Press
          accessibilityRole="link"
          accessibilityLabel={`Shop this runway look, ${CLIP.shopTotal}`}
          onPress={() => router.push('/Product')}
          style={{ height: 48, borderRadius: 24, backgroundColor: color.paper, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}
        >
          <Label letterSpacing={2} color={color.darkSurface}>
            Shop this runway look
          </Label>
          <Text size={14} letterSpacing={0.3} color={color.darkSurface}>
            {CLIP.shopTotal}
          </Text>
        </Press>
      </Rise>

      <TabBar active="runway" />

      {toast && !lbOpen ? <LookbookToast message={toast} onChange={() => setLbOpen(true)} bottom={fromBottom(124)} /> : null}
      <LookbookSheet
        visible={lbOpen}
        lookId={CLIP.id}
        onClose={() => setLbOpen(false)}
        onDone={(t) => {
          setToast(t);
          setLbOpen(false);
        }}
      />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share runway clip" url="https://poseclip.com/runway/maison-verre-fw26/07" message="Maison Verre FW26, look 07 on POSECLIP" messageHref="/NewMessage" />
    </Screen>
  );
}
