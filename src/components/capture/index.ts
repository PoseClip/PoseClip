/**
 * The camera flows: the six-angle shoot (Capture, CoachCapture) and Angle Proof
 * (AngleProof, AngleProofReview, AngleProofInfo). Import with `@/components/capture`.
 * VisionCamera is only ever loaded through useCamera, which falls back to a mock.
 */
export * from './angles';
export * from './clips';
export * from './useTicker';
export * from './useShootTimeline';
export * from './useProofTimeline';
export * from './useCamera';
export * from './useScreenFocused';
export * from './Target';
export * from './CaptureHeader';
export * from './PermissionGate';
export * from './Viewfinder';
export * from './ShootButton';
export * from './ProgressRing';
export * from './TrackBox';
export * from './AngleHud';
export * from './ShotList';
export * from './ModePicker';
export * from './PillButton';
export * from './CameraControls';
export * from './ClipThumb';
export * from './GhostOutline';
export * from './ShootStage';
export * from './CoachMarks';
