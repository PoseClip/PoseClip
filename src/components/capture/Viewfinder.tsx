import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { StageBackdrop, FigureFill } from '@/components/feed';
import type { AngleName } from './angles';
import { cameraModuleAvailable, CameraState } from './useCamera';
import { PermissionGate } from './PermissionGate';

export interface ViewfinderProps {
  /** The camera, or null for a static picture of the screen (coach marks). */
  camera: CameraState | null;
  /** Which way the placeholder figure turns while the camera is mocked. */
  figureAngle: AngleName | 'Side';
  /** Slide the figure 18 % right and shrink it (Angle Proof's "step into the outline"). */
  figureOffTarget?: boolean;
  /** Drawn over the picture: HUD, ring, outline. */
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * The rounded 18 pt viewfinder: the live camera when there is one, otherwise
 * the design's stone stage and figure. Grows to fill the column up to 540 pt.
 */
export function Viewfinder({ camera, figureAngle, figureOffTarget, children, style }: ViewfinderProps) {
  const live = camera?.status === 'live';
  const preview = live ? camera.renderPreview(StyleSheet.absoluteFill) : null;
  return (
    <View style={[{ marginTop: 4, marginHorizontal: 10, flex: 1, maxHeight: 540, borderRadius: 18, overflow: 'hidden', backgroundColor: color.stone }, style]}>
      {preview ?? (
        <>
          <StageBackdrop floorHeight="17%" />
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: '9%', bottom: '5%', transform: figureOffTarget ? [{ translateX: '18%' }, { scale: 0.92 }] : undefined, transformOrigin: '50% 90%' }}>
            <FigureFill angle={figureAngle} />
          </View>
        </>
      )}
      {children}
      {camera ? <PermissionGate status={camera.status} onAllow={() => void camera.requestPermission()} onOpenSettings={camera.openSettings} /> : null}
      {__DEV__ && camera && camera.status === 'mock' && !cameraModuleAvailable ? (
        <Text size={11} lineHeight={1.3} color="rgba(26,26,26,.55)" style={{ position: 'absolute', right: 14, top: 46, maxWidth: 120, textAlign: 'right' }}>
          Camera unavailable in this build — open with npx expo run:ios
        </Text>
      ) : null}
    </View>
  );
}
