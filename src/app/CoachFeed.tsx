import React, { useState } from 'react';
import { Screen } from '@/ui';
import { CoachOverlay, CoachStep, CoachTargets, FeedPreview, useCoachRects } from '@/components/help';

/**
 * Feed tour (design/CoachFeed.dc.html).
 * A still of the Pose feed under a dimmed scrim with four tips: the piece dot, the
 * six-angles chip, the flame and the + button. Next / Back / tap-anywhere step through;
 * Skip tour → /Main; the last step's "Start posing" → /CoachCapture. No search params.
 *
 * The still is inert. Routes its shared pieces would reach on the live feed, for scripts/check-routes.mjs:
 * FeedMasthead → '/Main' '/Runway' '/Highlights' '/Search' '/Look' '/Angles' · ActionRail → '/Comments' ·
 * CaptionBlock → '/Profile' '/Designer' '/Product' · TabBar → '/Capture'.
 */
const STEPS: CoachStep[] = [
  { key: 'dot', title: 'Tap a dot, see the piece', body: 'Each dot is a tagged piece. Tap one for the brand, price, size worn and fit, then add it to your bag.', place: 'below' },
  { key: 'chip', title: 'Six angles, one look', body: 'This mark means the look was shot from every angle. Tap it to turn the outfit and see the back, the walk and the details.', place: 'below' },
  { key: 'heat', title: 'Give it heat', body: 'Tap the flame to fire a look you love. The hottest looks lead each issue of the magazine.', place: 'below' },
  { key: 'plus', title: 'Your turn', body: 'Tap + to shoot your own look. Prop your phone up and POSECLIP records each angle for you.', place: 'above' },
];

export default function CoachFeedScreen() {
  const [i, setI] = useState(0);
  const { rects, report } = useCoachRects();
  return (
    <Screen>
      <CoachTargets report={report}>
        <FeedPreview />
      </CoachTargets>
      <CoachOverlay steps={STEPS} index={i} onIndex={setI} hole={rects[STEPS[i].key] ?? null} skipHref="/Main" finalHref="/CoachCapture" finalLabel="Start posing" />
    </Screen>
  );
}
