import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Press, Screen } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CaptureHeader, Viewfinder, GhostOutline, AngleHud, CheckChip, ShotList, ShootButton, useCamera, useScreenFocused, useProofTimeline, saveProofClip, resetProof, PROOF_ANGLES, PROOF_CLIP_MS } from '@/components/capture';

/**
 * Angle Proof · guided four-shot camera (design/AngleProof.dc.html). Dark modal.
 * Front, Side, Back, Walk: a dashed outline to step into, a timed pose check
 * (full body, angle, light), then a 1.8 s clip per shot. The shutter skips
 * the rest of the aim. The pose check is simulated on a timer: POSECLIP does
 * no face or body detection, nothing leaves the phone.
 * Links: Close → back (falls back to '/Capture'), ? → '/AngleProofInfo',
 * Review · earn the badge → '/AngleProofReview'.
 * Search params: `mock=1` forces the toned stage instead of the live camera.
 */
export default function AngleProofScreen() {
  const { mock } = useLocalSearchParams<{ mock?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const camera = useCamera({ forceMock: mock === '1', active: useScreenFocused() });

  const { view, shutter } = useProofTimeline({
    onRecordStart: (angle) => {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      camera.startRecording((uri) => saveProofClip(angle, uri, PROOF_CLIP_MS), PROOF_CLIP_MS);
    },
    onRecordEnd: () => camera.stopRecording(),
  });

  useEffect(() => {
    resetProof();
  }, []);

  const current = view.angle === 'All four' ? PROOF_ANGLES[0] : view.angle;
  const bottom = Math.max(insets.bottom, 34) + 2;

  return (
    <Screen dark>
      <CaptureHeader
        title="Angle Proof · Look 09"
        closeFallback="/Capture"
        right={
          <Press accessibilityLabel="What is Angle Proof" accessibilityRole="link" onPress={() => router.push('/AngleProofInfo')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={15} color={color.paper}>
              ?
            </Text>
          </Press>
        }
      />

      <Viewfinder camera={camera} figureAngle={current} figureOffTarget={view.offTarget} style={{ maxHeight: 520 }}>
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: '9%', bottom: '5%' }}>
          <GhostOutline angle={current} opacity={view.ghostOpacity} />
        </View>
        <AngleHud counter={view.counter} counterSuffix="Set shots" seen={{ label: view.chip, on: view.phase !== 'aim', bg: view.chipBg, fg: view.chipFg, dot: view.chipDot }} angle={view.angle} line={view.line} promptRight={16}>
          {view.checks.length ? (
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 6 }}>
              {view.checks.map((c) => (
                <CheckChip key={c.t} label={c.t} on={c.on} />
              ))}
            </View>
          ) : null}
        </AngleHud>
      </Viewfinder>

      <ShotList shots={view.shots} gap={6} boldNow={false} />
      <Text size={12} lineHeight={1.5} color={color.darkMuted} style={{ marginTop: 12, marginHorizontal: 18 }}>
        Pose check runs on your phone. Nothing leaves it until you post.
      </Text>
      <View style={{ height: 70 + bottom + 14 }} />

      <View style={{ position: 'absolute', left: 0, right: 0, bottom, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        {view.done ? (
          <Press accessibilityRole="link" haptic="light" onPress={() => router.push('/AngleProofReview')} style={{ height: 54, paddingHorizontal: 26, borderRadius: 27, backgroundColor: color.paper, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Label letterSpacing={2} color={color.ink}>
              Review · earn the badge
            </Label>
          </Press>
        ) : (
          <ShootButton accessibilityLabel="Take this angle now" size={70} inner={56} recording={view.phase === 'rec'} onPress={shutter} />
        )}
      </View>
    </Screen>
  );
}
