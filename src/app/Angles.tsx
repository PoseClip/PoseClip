import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, TabBar, Press, Icon, ANGLES, ErrorState } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { FeedMasthead, ActionRail, StageBackdrop, FigureFill, AngleStrip, FeedSkeleton, FeedEmpty, useFeedLayout, useFeedLooks, useAngleCycle } from '@/components/feed';

/**
 * Feed 3 · Angles clip (design/Angles.dc.html).
 * The six-angle clip: the figure turns through Front, Walk, Sit, 3/4, Back and
 * Detail every 1.1 s; the strip at the bottom picks one and pauses; the 03 tab
 * fills as the clip plays.
 *
 * Routes reached through shared pieces on this screen (for scripts/check-routes.mjs):
 * TabBar → '/Main' '/Capture' '/Highlights' '/Profile'.
 */
export default function AnglesScreen() {
  const router = useRouter();
  const { fromTop, fromBottom } = useFeedLayout();
  const feed = useFeedLooks();
  const look = feed.looks[0];
  const [playing, setPlaying] = useState(true);
  const [sel, setSel] = useAngleCycle(playing, 1100);
  const [fire, setFire] = useState(false);

  const header = (
    <FeedMasthead
      variant="compact"
      active="angles"
      backHref="/Look"
      backLabel="Back to photos"
      progress={(sel + 1) / ANGLES.length}
      right={
        <ActionRail
          direction="horizontal"
          actions={[
            { kind: 'fire', pressed: fire, onPress: () => setFire((v) => !v) },
            { kind: 'comments', href: '/Comments' },
            { kind: 'more', href: '/LookOptions', accessibilityLabel: 'More options: share, save, report' },
          ]}
        />
      }
    />
  );

  if (feed.loading || feed.error || !look) {
    return (
      <Screen>
        {header}
        {feed.loading ? (
          <FeedSkeleton style={{ paddingTop: 12, paddingBottom: fromBottom(84) + 12 }} />
        ) : feed.error ? (
          <ErrorState what="the angle clip" onRetry={feed.retry} style={{ paddingBottom: fromBottom(84) }} />
        ) : (
          <FeedEmpty actionHref="/Capture" style={{ paddingBottom: fromBottom(84) }} />
        )}
        <TabBar active="feed" />
      </Screen>
    );
  }

  const figure = { jacket: look.jacket, shirt: look.shirt, trouser: look.trouser, skin: look.skin };

  return (
    <Screen background={color.stone}>
      <StageBackdrop floorHeight="32%" />

      <Hero style={{ position: 'absolute', top: fromTop(164), bottom: fromBottom(250), left: 0, right: 0, overflow: 'hidden' }}>
        <FigureFill angle={ANGLES[sel]} seated hands hair="#141210" stoolStroke="#BDBDB8" {...figure} />
      </Hero>

      <View style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>{header}</View>

      <Rise style={{ position: 'absolute', left: 16, top: fromTop(152), gap: 2 }}>
        <Label letterSpacing={1.5} accessibilityLiveRegion="polite">
          Angle {sel + 1} / 6
        </Label>
        <Text size={52} weight={300} lineHeight={1} accessibilityRole="header">
          {ANGLES[sel]}
        </Text>
      </Rise>

      <Press
        accessibilityLabel={playing ? 'Pause angle clip' : 'Play angle clip'}
        onPress={() => setPlaying((v) => !v)}
        style={{ position: 'absolute', right: 12, top: fromTop(156), width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}
      >
        <Icon name={playing ? 'pause' : 'play'} size={14} color={color.ink} fill={color.ink} strokeWidth={playing ? 3 : 1.5} />
      </Press>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: fromBottom(92), gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingHorizontal: 16 }}>
          <Label letterSpacing={1.5} color="#D6D6D1">
            Angle clip · 0:06 · Slow turn
          </Label>
          <Press accessibilityRole="link" pressScale={1} onPress={() => router.push('/Runway')} style={{ height: 32, justifyContent: 'center' }}>
            <Label letterSpacing={1.5} color={color.paper}>
              Next: Runway ↓
            </Label>
          </Press>
        </View>
        <AngleStrip
          active={sel}
          onPick={(i) => {
            setSel(i);
            setPlaying(false);
          }}
          figure={{ ...figure, seated: true }}
        />
      </View>

      <TabBar active="feed" />
    </Screen>
  );
}
