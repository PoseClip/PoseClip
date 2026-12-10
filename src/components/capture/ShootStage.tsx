import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { ShootMode } from './angles';
import type { ShootView } from './useShootTimeline';
import type { CameraState } from './useCamera';
import { CaptureHeader, FlipCameraButton } from './CaptureHeader';
import { Viewfinder } from './Viewfinder';
import { TrackBox } from './TrackBox';
import { AngleHud } from './AngleHud';
import { ProgressRing } from './ProgressRing';
import { ShotList } from './ShotList';
import { ModePicker } from './ModePicker';
import { PillButton } from './PillButton';
import { ShootButton } from './ShootButton';
import { CameraControls } from './CameraControls';
import { OnTarget, Target } from './Target';

export interface ShootStageProps {
  view: ShootView;
  mode: ShootMode;
  voice: boolean;
  /** The camera, or null to draw a still picture of the screen (coach marks). */
  camera: CameraState | null;
  title?: string;
  closeFallback?: Href;
  /** Where the white Next disc goes once all six are captured. */
  nextHref?: Href;
  /** The "Angle Proof · 4 set shots" link. */
  proofHref?: Href;
  onShutter?: () => void;
  onSkip?: () => void;
  onPickShot?: (index: number) => void;
  onPickMode?: (mode: ShootMode) => void;
  onToggleVoice?: () => void;
  /** Static and untouchable, for the coach-mark tour. */
  inert?: boolean;
  /** Reports the finder, status pill, ring, shot list and controls for coach marks. */
  onTarget?: OnTarget;
}

/**
 * The six-angle shoot laid out as in design/Capture.dc.html: header, 18 pt
 * viewfinder with brackets, HUD and countdown ring, shot list, mode strip,
 * Angle Proof link and the voice · shutter · skip row. Capture drives it with
 * useShootTimeline; CoachCapture shows it frozen under the tour.
 */
export function ShootStage({ view, mode, voice, camera, title = 'Look 08 · Shoot', closeFallback = '/Main', nextHref = '/Clips', proofHref = '/AngleProof', onShutter, onSkip, onPickShot, onPickMode, onToggleVoice, inert, onTarget }: ShootStageProps) {
  const router = useRouter();
  const figureAngle = view.angle === 'All six' ? 'Front' : view.angle;
  return (
    <View style={{ flex: 1 }} pointerEvents={inert ? 'none' : 'auto'} accessibilityElementsHidden={inert} importantForAccessibility={inert ? 'no-hide-descendants' : 'auto'}>
      <CaptureHeader title={title} closeFallback={closeFallback} right={<FlipCameraButton front={camera?.position === 'front'} onPress={() => camera?.flip()} disabled={!camera} />} />

      <Target id="finder" onTarget={onTarget} style={{ flex: 1, maxHeight: 544 }}>
        <Viewfinder camera={camera} figureAngle={figureAngle} style={{ flex: 1, maxHeight: 540 }}>
          <TrackBox visible={view.tracking} close={view.trackClose} stroke={view.trackColor} />
          <AngleHud counter={view.counter} counterSuffix={mode} seen={{ label: view.seen, on: view.seenOn }} rec={view.recording ? view.secs : null} angle={view.angle} line={view.line} angleSpacing={0.5} onTarget={onTarget} />
          <Target id="ring" onTarget={onTarget} style={{ position: 'absolute', right: 10, bottom: 10, padding: 4 }}>
            <ProgressRing progress={view.ringProgress} text={view.ringText} stroke={view.ringColor} />
          </Target>
        </Viewfinder>
      </Target>

      <Target id="shots" onTarget={onTarget} style={{ marginTop: 10, marginHorizontal: 6, padding: 4 }}>
        <ShotList shots={view.shots} onPick={inert ? undefined : onPickShot} style={{ marginTop: 0, marginHorizontal: 0 }} />
      </Target>

      <Target id="controls" onTarget={onTarget} style={{ flex: 1, marginHorizontal: 8 }}>
        <ModePicker value={mode} onChange={(m) => onPickMode?.(m)} disabled={inert} />
        <PillButton
          title="Angle Proof · 4 set shots"
          letterSpacing={1.4}
          href={proofHref}
          accessibilityRole="link"
          left={
            <Text size={11} color={color.ember}>
              ✓
            </Text>
          }
          style={{ alignSelf: 'center', marginTop: 2 }}
        />
        <CameraControls
          sidePadding={20}
          left={<PillButton title={voice ? 'Voice on' : 'Voice off'} pressed={voice} onPress={onToggleVoice} />}
          center={
            view.done ? (
              <Press accessibilityRole="link" accessibilityLabel="Next" haptic="light" onPress={() => router.push(nextHref)} style={{ width: 74, height: 74, borderRadius: 37, backgroundColor: color.paper, alignItems: 'center', justifyContent: 'center' }}>
                <Label letterSpacing={2} color={color.ink}>
                  Next
                </Label>
              </Press>
            ) : (
              <ShootButton accessibilityLabel="Record this angle now" recording={view.recording} onPress={() => onShutter?.()} />
            )
          }
          right={<PillButton title="Skip" onPress={onSkip} disabled={view.done} />}
        />
      </Target>
    </View>
  );
}
