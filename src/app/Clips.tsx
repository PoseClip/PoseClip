import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Press, Chip, ChipRow, Skeleton, EmptyState, ErrorState } from '@/ui';
import { useListLoad } from '@/components/profile';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useDraft } from '@/state/draft';
import { CheckRow } from '@/components/social';
import { StepHeader, TitleBlock, FrameTile, draftActions, draftExtras, useDraftExtras, TRANSITIONS } from '@/components/create';

/**
 * Create 2 · Contact sheet (design/Clips.dc.html).
 * Six frames from the shoot, auto-cropped to the same backdrop; tapping one makes it the
 * cover. "+ Add frame" and "Re-shoot cover" return to Capture; Next goes to VideoEdit.
 * Clip order reads the draft; "Stitch frames into a clip" and "Transition" are kept in the
 * create-flow extras store.
 * Search params: `state=loading|empty|error` previews the frame grid's states (default: loaded).
 */
export default function ClipsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ state?: string }>();
  const clips = useDraft((s) => s.clips);
  const order = useDraft((s) => s.selectedClips);
  const { cover, stitch, transition } = useDraftExtras();
  const [pickTransition, setPickTransition] = useState(false);
  useEffect(() => {
    draftActions.ensureClips();
  }, []);
  const { status: state, retry: load } = useListLoad(clips.length, params.state, 600);

  const frames = clips.map((c, i) => ({ n: i + 1, angle: c.angle }));
  const rows = [frames.slice(0, 3), frames.slice(3, 6)];

  return (
    <Screen>
      <StepHeader backHref="/Capture" backLabel="Back to the shoot" next={{ title: 'Next', href: '/VideoEdit' }} />
      <ScreenScroll>
        <Rise>
          <TitleBlock title="Contact sheet" body="Six frames, auto-cropped to the same backdrop. Tap one to make it the cover." />

          <View style={{ marginHorizontal: 10, borderRadius: 18, overflow: 'hidden', gap: 3 }}>
            {state === 'loading' ? (
              [0, 1].map((r) => (
                <View key={r} style={{ flexDirection: 'row', gap: 3 }}>
                  {[0, 1, 2].map((c) => (
                    <Skeleton key={c} height={186} radius={0} style={{ flex: 1 }} />
                  ))}
                </View>
              ))
            ) : state === 'error' ? (
              <ErrorState what="your frames" onRetry={load} style={{ minHeight: 375, backgroundColor: color.surface }} />
            ) : state === 'empty' ? (
              <EmptyState glyph="◎" title="No frames yet" body="Six angles, one outfit. The camera guides you through each one." actionLabel="Open camera" actionHref="/Capture" style={{ minHeight: 375, backgroundColor: color.surface }} />
            ) : (
              rows.map((row, r) => (
                <View key={r} style={{ flexDirection: 'row', gap: 3 }}>
                  {row.map((f) => (
                    <FrameTile key={f.n} n={f.n} angle={f.angle} isCover={cover === f.n - 1} onPress={() => draftExtras.set({ cover: f.n - 1 })} />
                  ))}
                </View>
              ))
            )}
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, marginHorizontal: 20 }}>
            <Press accessibilityRole="link" onPress={() => router.push('/Capture')} style={{ height: 44, justifyContent: 'center' }}>
              <Label letterSpacing={2}>+ Add frame</Label>
            </Press>
            <Press accessibilityRole="link" onPress={() => router.push('/Capture')} style={{ height: 44, justifyContent: 'center' }}>
              <Label letterSpacing={2} color={color.sub}>
                Re-shoot cover
              </Label>
            </Press>
          </View>

          <View style={{ marginTop: 10, marginHorizontal: 20, borderTopWidth: 1, borderTopColor: color.ink }}>
            <View style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <Label letterSpacing={1.5} color={color.sub}>
                Clip order
              </Label>
              <Text size={15} style={{ marginTop: 6 }}>
                {(order.length ? order : frames.map((f) => f.angle)).join(' → ')}
              </Text>
            </View>
            <CheckRow title="Stitch frames into a clip" checked={stitch} onChange={(v) => draftExtras.set({ stitch: v })} minHeight={52} />
            <Press
              accessibilityRole="button"
              accessibilityLabel="Transition"
              accessibilityValue={{ text: transition }}
              accessibilityState={{ expanded: pickTransition }}
              pressScale={1}
              onPress={() => setPickTransition((v) => !v)}
              style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}
            >
              <Text size={15}>Transition</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Label letterSpacing={1.6}>{transition}</Label>
                <Text size={11} color={color.ink} accessible={false}>
                  ▾
                </Text>
              </View>
            </Press>
            {pickTransition ? (
              <ChipRow accessibilityLabel="Transition" style={{ paddingVertical: 12 }}>
                {TRANSITIONS.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    selected={transition === t}
                    onPress={() => {
                      draftExtras.set({ transition: t });
                      setPickTransition(false);
                    }}
                  />
                ))}
              </ChipRow>
            ) : null}
          </View>
          <View style={{ height: 28 }} />
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
