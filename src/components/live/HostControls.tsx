import React, { useState } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Press, Icon, Figure } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { LiveBadge, LivePill, GradientFill } from '@/components/runway';
import { PermissionGate, type CameraState } from '@/components/capture';

/** "1,284 watching" in the translucent live pill. */
export function ViewerPill({ count, style }: { count: number; style?: StyleProp<ViewStyle> }) {
  return <LivePill style={style}>{`${count.toLocaleString('en-US')} watching`}</LivePill>;
}

export interface HostControlsProps {
  clock: string;
  viewers: number;
  muted: boolean;
  onToggleMute: () => void;
  /** Shows a flip-camera button when given. design/LiveHost has none, so the screen leaves it out. */
  onFlip?: () => void;
  style?: StyleProp<ViewStyle>;
}

/** The host's top strip over the camera: LIVE badge, clock, viewers, an optional flip camera and the Mic on/off pill. */
export function HostControls({ clock, viewers, muted, onToggleMute, onFlip, style }: HostControlsProps) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 8 }, style]}>
      <LiveBadge />
      <LivePill>{clock}</LivePill>
      <ViewerPill count={viewers} />
      <View style={{ flex: 1 }} />
      {onFlip ? (
        <Press accessibilityLabel="Flip camera" onPress={onFlip} style={{ width: 30, height: 30, borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,.6)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="flipCamera" size={16} color={color.paper} strokeWidth={1.5} />
        </Press>
      ) : null}
      <Press
        accessibilityLabel="Microphone"
        accessibilityValue={{ text: muted ? 'Mic off' : 'Mic on' }}
        accessibilityState={{ selected: muted }}
        onPress={onToggleMute}
        style={{ height: 30, paddingHorizontal: 12, borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,.6)', justifyContent: 'center' }}
      >
        <Text size={11} color={color.paper}>
          {muted ? 'Mic off' : 'Mic on'}
        </Text>
      </Press>
    </View>
  );
}

/**
 * The host's camera stage: the live preview when VisionCamera runs, otherwise the
 * design's dark gradient, floor and figure. Children draw over it.
 */
export function HostStage({ camera, children, style }: { camera: CameraState; children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const [h, setH] = useState(0);
  const preview = camera.status === 'live' ? camera.renderPreview(StyleSheet.absoluteFill) : null;
  return (
    <View style={[{ overflow: 'hidden', backgroundColor: '#1C1B19' }, style]} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {preview ?? (
        <>
          <GradientFill stops={[{ offset: 0, color: '#3B3833' }, { offset: 1, color: '#1C1B19' }]} />
          <View accessible={false} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '22%', backgroundColor: color.darkStage }} />
          <View accessible={false} pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: '12%', alignItems: 'center' }}>
            {h > 0 ? <Figure angle="Front" height={h * 0.76} /> : null}
          </View>
        </>
      )}
      <PermissionGate status={camera.status} onAllow={() => void camera.requestPermission()} onOpenSettings={camera.openSettings} />
      {children}
    </View>
  );
}
