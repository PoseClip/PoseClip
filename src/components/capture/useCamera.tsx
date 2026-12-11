import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Platform, StyleProp, ViewStyle } from 'react-native';

/**
 * The phone's camera behind a small, mockable surface. VisionCamera 5 (Nitro)
 * is loaded lazily so Jest, web and builds without the native module never
 * touch it; those get the `mock` status and the screens draw the toned stage
 * and figure instead. POSECLIP never stores face data: no detection runs here.
 */
type VisionCamera = typeof import('react-native-vision-camera');
type Recorder = import('react-native-vision-camera').Recorder;

function loadVisionCamera(): VisionCamera | null {
  if (Platform.OS === 'web' || process.env.JEST_WORKER_ID !== undefined) return null;
  try {
    // Lazy on purpose: the native Nitro module must not be required under Jest or on web.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-vision-camera') as VisionCamera;
  } catch {
    return null;
  }
}

const vc = loadVisionCamera();

/** Whether the native camera module is linked into this build. */
export const cameraModuleAvailable = vc !== null;

export type CameraPosition = 'back' | 'front';

/**
 * live: previewing. mock: no module or no device, draw the placeholder.
 * requesting: permission not asked yet. blocked: denied, send to Settings.
 */
export type CameraStatus = 'live' | 'mock' | 'requesting' | 'blocked';

export interface CameraState {
  status: CameraStatus;
  position: CameraPosition;
  flip: () => void;
  torch: boolean;
  hasTorch: boolean;
  setTorch: (on: boolean) => void;
  /** Camera and microphone prompts, as the Permissions screen's "Allow camera and mic". */
  requestPermission: () => Promise<void>;
  openSettings: () => void;
  /** The live preview, sized by `style`; null when there is nothing to show. */
  renderPreview: (style?: StyleProp<ViewStyle>) => React.ReactNode;
  /** Starts a clip; `onFinished` gets the file path (undefined in the mock). */
  startRecording: (onFinished: (uri: string | undefined) => void, maxMs?: number) => void;
  stopRecording: () => void;
  cancelRecording: () => void;
}

function useMockCamera(_active: boolean): CameraState {
  const [position, setPosition] = useState<CameraPosition>('back');
  const [torch, setTorch] = useState(false);
  const pending = useRef<((uri: string | undefined) => void) | null>(null);
  return {
    status: 'mock',
    position,
    flip: () => setPosition((p) => (p === 'back' ? 'front' : 'back')),
    torch,
    hasTorch: position === 'back',
    setTorch,
    requestPermission: async () => {},
    openSettings: () => void Linking.openSettings(),
    renderPreview: () => null,
    startRecording: (onFinished) => {
      pending.current = onFinished;
    },
    stopRecording: () => {
      const cb = pending.current;
      pending.current = null;
      cb?.(undefined);
    },
    cancelRecording: () => {
      pending.current = null;
    },
  };
}

function useLiveCamera(active: boolean): CameraState {
  const lib = vc as VisionCamera;
  const cam = lib.useCameraPermission();
  const mic = lib.useMicrophonePermission();
  const [position, setPosition] = useState<CameraPosition>('back');
  const [torch, setTorch] = useState(false);
  const device = lib.useCameraDevice(position);
  const videoOutput = lib.useVideoOutput({ targetResolution: lib.CommonResolutions.FHD_16_9, enableAudio: mic.hasPermission });
  const recorder = useRef<Recorder | null>(null);

  const status: CameraStatus = !cam.hasPermission ? (cam.canRequestPermission ? 'requesting' : 'blocked') : device ? 'live' : 'mock';

  const requestPermission = useCallback(async () => {
    if (cam.canRequestPermission) await cam.requestPermission();
    if (mic.canRequestPermission) await mic.requestPermission();
  }, [cam, mic]);

  const startRecording = useCallback(
    (onFinished: (uri: string | undefined) => void, maxMs?: number) => {
      if (status !== 'live') {
        onFinished(undefined);
        return;
      }
      void videoOutput
        .createRecorder(maxMs ? { maxDuration: maxMs / 1000 + 0.5 } : {})
        .then((rec) => {
          recorder.current = rec;
          return rec.startRecording(
            (filePath) => {
              if (recorder.current === rec) recorder.current = null;
              onFinished(filePath);
            },
            () => {
              if (recorder.current === rec) recorder.current = null;
              onFinished(undefined);
            },
          );
        })
        .catch(() => onFinished(undefined));
    },
    [status, videoOutput],
  );

  const stopRecording = useCallback(() => {
    const rec = recorder.current;
    if (rec?.isRecording) void rec.stopRecording().catch(() => undefined);
  }, []);

  const cancelRecording = useCallback(() => {
    const rec = recorder.current;
    recorder.current = null;
    if (rec?.isRecording) void rec.cancelRecording().catch(() => undefined);
  }, []);

  useEffect(() => cancelRecording, [cancelRecording]);

  const renderPreview = useCallback(
    (style?: StyleProp<ViewStyle>) => {
      if (status !== 'live' || !device) return null;
      const Camera = lib.Camera;
      return <Camera device={device} isActive={active} outputs={[videoOutput]} torchMode={torch && device.hasTorch ? 'on' : 'off'} resizeMode="cover" style={style} />;
    },
    [status, device, active, videoOutput, torch, lib],
  );

  return {
    status,
    position,
    flip: () => setPosition((p) => (p === 'back' ? 'front' : 'back')),
    torch: torch && !!device?.hasTorch,
    hasTorch: !!device?.hasTorch,
    setTorch,
    requestPermission,
    openSettings: () => void Linking.openSettings(),
    renderPreview,
    startRecording,
    stopRecording,
    cancelRecording,
  };
}

export interface UseCameraOptions {
  /** Draw the toned stage even when a real camera exists (e.g. from a `?mock=1` search param). */
  forceMock?: boolean;
  /** Keep the session running only while the screen is focused (see useScreenFocused). */
  active?: boolean;
}

/** The camera for a capture screen: live when the module, permission and a device are there, mock otherwise. */
export function useCamera({ forceMock = false, active = true }: UseCameraOptions = {}): CameraState {
  const impl = vc && !forceMock ? useLiveCamera : useMockCamera;
  return impl(active);
}
