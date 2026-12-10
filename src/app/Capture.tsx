import React, { useEffect } from 'react';
import { useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Screen } from '@/ui';
import { ShootStage, useCamera, useScreenFocused, useShootTimeline, saveDraftClip, clearDraftClip, resetDraftClips, SHOOT_CLIP_MS } from '@/components/capture';

/**
 * Create 1 · The shoot (design/Capture.dc.html). Full-screen dark modal.
 * Six angles in order (Front, Walk, Sit, 3/4, Back, Detail): each aims 1.4 s,
 * holds 0.8 s and records a 2.5 s clip. Auto runs by itself; Manual and
 * 360° Clip wait for the shutter. Skip drops an angle, tapping a finished shot
 * reshoots it, Voice on/off toggles the cues, Flip camera switches lenses with
 * VisionCamera. Clips land in the draft (src/state/draft.ts) per angle.
 * Links: Close → back (falls back to '/Main'), Angle Proof → '/AngleProof',
 * Next (once all six are done) → '/Clips'.
 * Search params: `mock=1` forces the toned stage instead of the live camera.
 * Without the native camera module (Expo Go, web, Jest) the stage shows anyway.
 */
export default function CaptureScreen() {
  const { mock } = useLocalSearchParams<{ mock?: string }>();
  const camera = useCamera({ forceMock: mock === '1', active: useScreenFocused() });

  const timeline = useShootTimeline({
    onRecordStart: (angle) => {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      camera.startRecording((uri) => saveDraftClip(angle, uri, SHOOT_CLIP_MS), SHOOT_CLIP_MS);
    },
    onRecordEnd: (angle, completed) => {
      if (completed) camera.stopRecording();
      else {
        camera.cancelRecording();
        clearDraftClip(angle);
      }
    },
  });

  // A fresh shoot each time the camera opens.
  useEffect(() => {
    resetDraftClips();
  }, []);

  const skip = () => {
    const i = timeline.state.current;
    timeline.skip();
    if (i !== null) clearDraftClip(timeline.view.shots[i].label);
  };

  return (
    <Screen dark>
      <ShootStage
        view={timeline.view}
        mode={timeline.state.mode}
        voice={timeline.state.voice}
        camera={camera}
        title="Look 08 · Shoot"
        closeFallback="/Main"
        nextHref="/Clips"
        proofHref="/AngleProof"
        onShutter={timeline.shutter}
        onSkip={skip}
        onPickShot={timeline.pickShot}
        onPickMode={timeline.pickMode}
        onToggleVoice={timeline.toggleVoice}
      />
    </Screen>
  );
}
