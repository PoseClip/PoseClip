import React from 'react';
import { View } from 'react-native';
import { Button } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import type { CameraStatus } from './useCamera';

export interface PermissionGateProps {
  status: CameraStatus;
  onAllow: () => void;
  onOpenSettings: () => void;
}

/**
 * Camera permission over the viewfinder, with the Permissions screen's copy.
 * Before the first prompt it offers "Allow camera and mic"; once denied it
 * sends the person to the phone's Settings.
 */
export function PermissionGate({ status, onAllow, onOpenSettings }: PermissionGateProps) {
  if (status !== 'requesting' && status !== 'blocked') return null;
  const blocked = status === 'blocked';
  return (
    <View accessibilityViewIsModal style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(17,17,17,.72)', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <View style={{ width: '100%', maxWidth: 320, gap: 10, alignItems: 'center' }}>
        <Text size={22} weight={300} color={color.paper} align="center" accessibilityRole="header">
          Pose needs your camera
        </Text>
        <Text size={13} lineHeight={1.5} color={color.line} align="center" style={{ marginBottom: 8 }}>
          We use it only when you shoot a look. Your six angles stay on your phone until you post.
        </Text>
        <Button title={blocked ? 'Open Settings' : 'Allow camera and mic'} variant="filledLight" size="m" fullWidth={false} onPress={blocked ? onOpenSettings : onAllow} />
      </View>
    </View>
  );
}
