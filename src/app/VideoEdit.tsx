import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, BottomBar, Button, Press, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { draft, useDraft } from '@/state/draft';
import { useSession } from '@/state/session';
import {
  AdjustPanel,
  CaptionsPanel,
  DEFAULT_TEMPLATE,
  PlaybackBar,
  PreviewStage,
  SoundPicker,
  SpeedPicker,
  TemplatePicker,
  TextOverlayEditor,
  Timeline,
  ToolStrip,
  TrimPanel,
  clipId,
  effLen,
  initialEditor,
  sampleClips,
  templateKeyFor,
  templateLabel,
  useEditor,
  usePlayback,
  type Clip,
} from '@/components/videoedit';

/**
 * Create 2b · Edit video (design/VideoEdit.dc.html).
 * Preview of the clip under the playhead, play/pause + Undo, the timeline of
 * clips, and seven tools: Overlays (templates and their options), Text, Trim,
 * Speed, Captions, Adjust, Sound. Back goes to the contact sheet (/Clips);
 * Next and the bottom button save the edit to the draft and go to /Tag;
 * "Choose a sound" goes to /AddSound; the empty state opens the camera (/Capture).
 *
 * Search params:
 *  - template: "Outfit of the week" (default) | "Get ready with me" | "Fit check" |
 *    "Shop the look" | "Before / after" | "Day in my outfits" | "None" — the overlay to start on.
 *  - state: loading | empty | error — preview the clip list's states (default loads in ~600 ms).
 *
 * Clips come from the draft when Capture recorded some; otherwise the design's sample six.
 * No video exists yet: FigureStage stands in and usePlayback's `progress` shared value is the clock.
 */
export default function VideoEditScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    template?: string | string[];
    state?: string | string[];
  }>();
  const templateParam = Array.isArray(params.template) ? params.template[0] : params.template;
  const stateParam = Array.isArray(params.state) ? params.state[0] : params.state;

  const [status, setStatus] = useState<'loading' | 'ready' | 'empty' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setStatus(stateParam === 'empty' || stateParam === 'error' ? stateParam : 'ready'), 600);
    return () => clearTimeout(t);
  }, [stateParam, attempt]);

  const bottomBarHeight = 12 + 52 + Math.max(insets.bottom, 16);

  if (status === 'ready') {
    return (
      <Screen>
        <Editor templateParam={templateParam ?? DEFAULT_TEMPLATE} bottomBarHeight={bottomBarHeight} />
      </Screen>
    );
  }
  return (
    <Screen>
      <EditHeader />
      {status === 'loading' ? (
        <LoadingBody />
      ) : status === 'empty' ? (
        <EmptyState glyph="◎" title="Pose your first look" body="Six angles, one outfit. The camera guides you through each one." actionLabel="Open camera" onAction={() => router.push('/Capture')} />
      ) : (
        <ErrorState
          what="your clips"
          onRetry={() => {
            setStatus('loading');
            setAttempt((a) => a + 1);
          }}
        />
      )}
    </Screen>
  );
}

/** "Edit video · Look 08" between Back (to the contact sheet) and, once the clips are in, "Next". */
function EditHeader({ onNext }: { onNext?: () => void }) {
  return (
    <Header
      leading="back"
      backHref="/Clips"
      backLabel="Back to the contact sheet"
      sidePadding={8}
      center={
        <Label letterSpacing={3} color={color.ink}>
          Edit video · Look 08
        </Label>
      }
      right={
        onNext ? (
          <Press accessibilityRole="link" accessibilityLabel="Next" onPress={onNext} style={{ height: 44, paddingHorizontal: 12, justifyContent: 'center' }}>
            <Label letterSpacing={2} weight={600} color={color.ink}>
              Next
            </Label>
          </Press>
        ) : null
      }
    />
  );
}

function LoadingBody() {
  return (
    <View accessibilityLabel="Loading your clips" style={{ paddingTop: 6, alignItems: 'center', gap: 16 }}>
      <Skeleton width={198} height={352} radius={18} />
      <View
        style={{
          flexDirection: 'row',
          gap: 3,
          paddingHorizontal: 14,
          alignSelf: 'stretch',
        }}
      >
        {[52, 66, 56, 52, 52, 52].map((w, i) => (
          <Skeleton key={i} width={w} height={44} radius={8} />
        ))}
      </View>
    </View>
  );
}

/** Clips recorded on Capture, or the design's sample six when there are none yet. */
function clipsFromDraft(): Clip[] {
  const recorded = draft.get().clips;
  if (!recorded.length) return sampleClips();
  return recorded.map((c) => ({
    id: clipId(),
    label: c.angle,
    angle: c.angle,
    len: Math.max(0.5, Math.round((c.durationMs / 1000) * 10) / 10),
    speed: 1,
  }));
}

function Editor({ templateParam, bottomBarHeight }: { templateParam: string; bottomBarHeight: number }) {
  const router = useRouter();
  const region = useSession((s) => s.region);
  const sound = useDraft((d) => d.sound);
  const editor = useEditor(() => initialEditor(templateKeyFor(templateParam), clipsFromDraft()));
  const { s, set, undo, canUndo } = editor;
  const clips = s.clips;
  const sel = Math.min(s.sel, clips.length - 1);
  const playback = usePlayback(clips, sel);
  const shown = clips[playback.headClip] ?? clips[sel];

  /** Save what the next steps need (template and clip order) and move on to tagging the pieces. */
  const next = () => {
    playback.stop();
    draft.set({
      template: templateLabel(s.tpl),
      selectedClips: clips.map((c) => c.angle),
      clips: clips.map((c) => ({
        angle: c.angle,
        durationMs: Math.round(effLen(c) * 1000),
      })),
    });
    router.push('/Tag');
  };

  return (
    <>
      <EditHeader onNext={next} />
      <ScreenScroll form bottomBar={bottomBarHeight}>
        <Rise>
          <View style={{ alignItems: 'center', paddingTop: 6 }}>
            <Hero>
              <PreviewStage clip={shown} selectedClip={clips[sel]} s={s} head={playback.head} total={playback.total} />
            </Hero>
          </View>
          <PlaybackBar playing={playback.playing} onToggle={playback.toggle} head={playback.head} total={playback.total} onUndo={undo} canUndo={canUndo} />
          <Timeline clips={clips} selected={sel} onPick={(i) => set({ sel: i })} playhead={playback.playing ? playback.headClip : undefined} />
          <ToolStrip active={s.tab} onPick={(tab) => set({ tab })} />
          {s.tab === 'overlay' ? (
            <TemplatePicker editor={editor} />
          ) : s.tab === 'text' ? (
            <TextOverlayEditor editor={editor} />
          ) : s.tab === 'trim' ? (
            <TrimPanel editor={editor} head={playback.head} />
          ) : s.tab === 'speed' ? (
            <SpeedPicker editor={editor} />
          ) : s.tab === 'captions' ? (
            <CaptionsPanel editor={editor} />
          ) : s.tab === 'adjust' ? (
            <AdjustPanel editor={editor} />
          ) : (
            <SoundPicker editor={editor} chooseHref="/AddSound" sound={sound} region={region} />
          )}
        </Rise>
      </ScreenScroll>
      <BottomBar>
        <Button title="Next · tag the pieces" onPress={next} />
      </BottomBar>
    </>
  );
}
