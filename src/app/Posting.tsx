import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, ScreenTitle, Button, ButtonRow } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useDraft } from '@/state/draft';
import { enforceVisibility, memorialRestrictions, postingConfirmation } from '@/lib/rules/memorial';
import { ShareSheet } from '@/components/feed';
import { StepHeader, UploadRow, useUploadProgress, draftActions, lookLabel, useDraftExtras } from '@/components/create';

/**
 * Create 4 · Posting (design/Posting.dc.html).
 * Uploads the six angles with a progress row each (Waiting → 42% → Ready) and the overall
 * percentage in the title; when every angle is ready the screen becomes "Your look is live"
 * with Share (the feed's ShareSheet, "Send in a POSECLIP message" → /NewMessage) and
 * View look → /Angles. Back goes to AddSound.
 * Memorial looks (box ticked on Tag, or a caption that mentions RIP, a death or a celebration
 * of life) are saved privately: the visibility is enforced on the draft, the copy comes from
 * postingConfirmation(), and Share is not offered because memorial looks can't be shared.
 * Search params: `state=posting|live` (default posting, which plays through to live);
 * `memorial=1` previews the private result.
 */
const TONES = ['#CBCBC7', '#D6D1C8', '#E2E2DE', '#D6D1C8', '#CBCBC7', '#EDEDEA'];
/** The design's tagged line, shown when the draft has no pieces yet (opening /Posting directly). */
const SAMPLE_TAGGED = { count: 5, brands: ['Maison Verre', 'Halden', 'Arc Studio'] };

export default function PostingScreen() {
  const params = useLocalSearchParams<{ state?: string; memorial?: string }>();
  const clips = useDraft((s) => s.clips);
  const pieces = useDraft((s) => s.pieces);
  const caption = useDraft((s) => s.caption);
  const memorialBox = useDraft((s) => s.memorial);
  const visibility = useDraft((s) => s.visibility);
  const lookNumber = useDraftExtras((s) => s.lookNumber);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    draftActions.ensureClips();
  }, []);

  const angles = clips.length ? clips.map((c) => c.angle) : ['Front', 'Walk', 'Sit', '3/4', 'Back', 'Detail'];
  const { progress, pct, done } = useUploadProgress(angles.length, params.state === 'live' ? 100 : 0);

  const memorialInput = { caption, memorialBoxTicked: memorialBox || params.memorial === '1' };
  const restrictions = memorialRestrictions(memorialInput);
  const finalVisibility = enforceVisibility(visibility, memorialInput);
  const isPrivate = finalVisibility === 'private';

  useEffect(() => {
    if (done && finalVisibility !== visibility) draftActions.setVisibility(finalVisibility);
  }, [done, finalVisibility, visibility]);

  const tagged = pieces.length ? { count: pieces.length, brands: Array.from(new Set(pieces.map((p) => p.brand))) } : SAMPLE_TAGGED;
  const label = lookLabel(lookNumber);

  return (
    <Screen>
      <StepHeader backHref="/AddSound" center="wordmark" />
      <ScreenScroll>
        {!done ? (
          <Rise>
            <ScreenTitle
              title="Posting"
              right={
                <Label letterSpacing={1.4} color={color.sub} accessibilityLiveRegion="polite">
                  {pct}%
                </Label>
              }
            />
            <Text size={14} color={color.body} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 6 }}>
              Uploading your six angles. You can leave this screen; we’ll tell you when it’s live.
            </Text>
            <View style={{ paddingHorizontal: 16 }}>
              {angles.map((a, i) => (
                <UploadRow key={a} name={a} progress={progress[i] ?? 0} tone={TONES[i % TONES.length]} />
              ))}
            </View>
            <View style={{ marginTop: 18, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: color.surface }}>
              <Text size={13} color={color.body}>
                {tagged.count} pieces tagged · {tagged.brands.slice(0, 3).join(', ')}
              </Text>
            </View>
          </Rise>
        ) : (
          <View accessibilityRole="summary" accessibilityLiveRegion="polite" style={{ paddingTop: 40, paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
            <Hero>
              <View accessible={false} style={{ width: 220, height: 300, backgroundColor: color.stone }}>
                <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '18%', backgroundColor: color.darkStage }} />
                <View style={{ position: 'absolute', top: 10, left: 10, paddingVertical: 4, paddingHorizontal: 8, backgroundColor: color.paper }}>
                  <Label letterSpacing={1.2}>{angles.length} angles</Label>
                </View>
              </View>
            </Hero>
            <Rise style={{ alignItems: 'center', gap: 14, alignSelf: 'stretch' }}>
              <Text size={32} weight={300} align="center" accessibilityRole="header">
                {isPrivate ? 'Your look is saved' : 'Your look is live'}
              </Text>
              <Text size={14} color={color.body} align="center">
                {isPrivate ? postingConfirmation(memorialInput) : `${label} is in your lookbook and your followers’ feeds.`}
              </Text>
              {restrictions.canShare ? (
                <ButtonRow style={{ marginTop: 6 }}>
                  <Button title="Share" variant="outline" onPress={() => setShareOpen(true)} />
                  <Button title="View look" href="/Angles" style={{ height: 54, borderRadius: 27 }} />
                </ButtonRow>
              ) : (
                <Button title="View look" href="/Angles" style={{ marginTop: 6, height: 54, borderRadius: 27 }} />
              )}
            </Rise>
          </View>
        )}
      </ScreenScroll>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share look" messageHref="/NewMessage" />
    </Screen>
  );
}
