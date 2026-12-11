import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, ScreenTitle, Chip, Button, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useDraft } from '@/state/draft';
import { useSession } from '@/state/session';
import { soundRules } from '@/lib/rules/music';
import { useListLoad } from '@/components/profile';
import { StepHeader, SoundRow, FadeFooter, FADE_FOOTER_HEIGHT, draftActions, LIBRARY_TRACKS, MOODS, Mood } from '@/components/create';

/**
 * Create 3c · Add a sound (design/AddSound.dc.html).
 * Licensed-library tracks only (src/lib/rules/music.ts): a mood radio strip, one track at a
 * time (tapping it again clears it), the own-audio note, and "Post without a sound" /
 * "Post with “Track”" going to Posting. Skip clears the sound and goes to Posting. Back goes
 * to FitTags. There is no search and no upload: only `source: 'library'` can reach the draft.
 * Search params: `state=loading|empty|error` previews the track list's states (default: loaded).
 */
export default function AddSoundScreen() {
  const params = useLocalSearchParams<{ state?: string }>();
  const sound = useDraft((s) => s.sound);
  const region = useSession((s) => s.region);
  const [mood, setMood] = useState<Mood>('All');
  // Library tracks are cleared for sharing, sponsorship and brand deals in every region.
  const tracks = LIBRARY_TRACKS.filter((t) => !soundRules('library', region).muted && (mood === 'All' || t.mood === mood));
  const { status: state, retry: load } = useListLoad(LIBRARY_TRACKS.length, params.state, 600);
  const picked = sound?.source === 'library' ? LIBRARY_TRACKS.find((t) => t.id === sound.id) : undefined;
  const cta = picked ? `Post with “${picked.title}”` : 'Post without a sound';

  return (
    <Screen>
      <StepHeader backHref="/FitTags" center="wordmark" next={{ title: 'Skip', href: '/Posting', muted: true, onPress: () => draftActions.setSound(null) }} />
      <ScreenScroll bottomBar={FADE_FOOTER_HEIGHT + 20}>
        <Rise>
          <ScreenTitle
            title="Add a sound"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                Optional
              </Label>
            }
          />
          <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            Every track here is from POSECLIP’s licensed library, cleared for clips you share outside POSECLIP, sponsored poses and brand deals. There’s no search for any song.
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="radiogroup" accessibilityLabel="Mood" style={{ marginTop: 10 }} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 4, gap: 6 }}>
            {MOODS.map((m) => (
              <Chip key={m} caps label={m} selected={mood === m} onPress={() => setMood(m)} style={{ height: 36, borderRadius: 18, borderColor: color.ink }} />
            ))}
          </ScrollView>
          <View accessibilityRole="radiogroup" accessibilityLabel="Tracks" style={{ marginTop: 6, paddingHorizontal: 16 }}>
            {state === 'loading' ? (
              [0, 1, 2, 3, 4, 5].map((i) => (
                <View key={i} style={{ minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <Skeleton width={44} height={44} radius={0} />
                  <View style={{ flex: 1, gap: 6 }}>
                    <Skeleton height={14} width="55%" />
                    <Skeleton height={10} width="35%" />
                  </View>
                  <Skeleton height={10} width={28} />
                </View>
              ))
            ) : state === 'error' ? (
              <ErrorState what="the library" onRetry={load} style={{ paddingVertical: 32 }} />
            ) : state === 'empty' || tracks.length === 0 ? (
              <EmptyState glyph="♪" title="No tracks for this mood" body="Try another mood, or post without a sound." style={{ paddingVertical: 32 }} />
            ) : (
              tracks.map((t) => <SoundRow key={t.id} track={t} selected={picked?.id === t.id} onPress={() => draftActions.setSound(picked?.id === t.id ? null : t)} />)
            )}
          </View>
          <View style={{ marginTop: 18, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: color.surface }}>
            <Text size={13} lineHeight={1.45} color={color.body}>
              Using your own audio? It must be music you made or have the rights to. A clip with other commercial music can’t be sponsored, used in a brand deal or attached to a Seller Hub listing, and may be muted. In the EU, music a rightsholder has flagged is muted.
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
      <FadeFooter fadeStop={0.24}>
        <Button title={cta} href="/Posting" style={{ height: 54, borderRadius: 27 }} />
      </FadeFooter>
    </Screen>
  );
}
