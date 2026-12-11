import { act, renderHook } from '@testing-library/react-native';
import { draft } from '@/state/draft';
// Modules imported one by one: the component index also exports router-bound pieces Jest cannot load.
import { deriveShootView, useShootTimeline } from '@/components/capture/useShootTimeline';
import { deriveProofView, useProofTimeline } from '@/components/capture/useProofTimeline';
import { useCamera, cameraModuleAvailable } from '@/components/capture/useCamera';
import { saveDraftClip, clearDraftClip, saveProofClip, proof } from '@/components/capture/clips';
import { SHOOT_TICKS, SHOOT_STEP, SHOOT_HINT, SHOOT_PROMPT, PROOF_STEP, TICK_MS } from '@/components/capture/angles';

const { AIM, HOLD } = SHOOT_TICKS;
const base = { current: 0, k: 0, done: [] as number[], mode: 'Auto' as const, voice: true };

describe('six-angle shoot view', () => {
  it('aims, holds, records and finishes with the design copy', () => {
    expect(deriveShootView(base)).toMatchObject({ counter: '1 / 6', angle: 'Front', line: SHOOT_HINT.Front, seen: 'Looking for you', ringText: 'Auto' });
    expect(deriveShootView({ ...base, k: AIM - 1 })).toMatchObject({ seen: 'Seeing Front', line: SHOOT_PROMPT.Front, tracking: true });
    expect(deriveShootView({ ...base, k: AIM })).toMatchObject({ phase: 'hold', line: 'Hold it…', ringText: 'Hold' });
    expect(deriveShootView({ ...base, k: AIM + HOLD })).toMatchObject({ phase: 'record', recording: true, line: 'Recording Front', ringText: '3s' });
    const done = deriveShootView({ ...base, current: null, done: [0, 1, 2, 3, 4, 5] });
    expect(done).toMatchObject({ done: true, angle: 'All six', counter: '6 / 6', line: 'Every angle captured. Tap Next to review.', seen: 'Done', ringText: '✓' });
    expect(done.shots.every((s) => s.state === 'done')).toBe(true);
  });

  it('frames the Detail shot close', () => {
    expect(deriveShootView({ ...base, current: 5, k: AIM })).toMatchObject({ trackClose: true });
    expect(deriveShootView({ ...base, current: 5, k: 0 })).toMatchObject({ trackClose: false });
  });
});

describe('useShootTimeline', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('runs Auto by itself and reports each clip', async () => {
    const onRecordStart = jest.fn();
    const onRecordEnd = jest.fn();
    const { result } = await renderHook(() => useShootTimeline({ onRecordStart, onRecordEnd }));
    await act(() => jest.advanceTimersByTime(SHOOT_STEP * TICK_MS));
    expect(onRecordStart).toHaveBeenCalledWith('Front');
    expect(onRecordEnd).toHaveBeenCalledWith('Front', true);
    expect(result.current.state).toMatchObject({ current: 1, done: [0] });
    expect(result.current.view.shots[0].state).toBe('done');
    expect(result.current.view.shots[1].state).toBe('now');
  });

  it('skips, reshoots and waits for the shutter in Manual', async () => {
    const onRecordStart = jest.fn();
    const { result } = await renderHook(() => useShootTimeline({ onRecordStart }));
    await act(() => result.current.pickMode('Manual'));
    await act(() => jest.advanceTimersByTime(SHOOT_STEP * TICK_MS));
    expect(result.current.state.k).toBe(0);
    await act(() => result.current.skip());
    expect(result.current.state).toMatchObject({ current: 1, done: [0] });
    await act(() => result.current.pickShot(0));
    expect(result.current.state).toMatchObject({ current: 0, done: [] });
    await act(() => result.current.shutter());
    expect(onRecordStart).toHaveBeenCalledWith('Front');
    expect(result.current.view.recording).toBe(true);
    await act(() => jest.advanceTimersByTime(SHOOT_TICKS.REC * TICK_MS));
    expect(result.current.state).toMatchObject({ current: 1, done: [0], k: 0 });
    await act(() => jest.advanceTimersByTime(SHOOT_STEP * TICK_MS));
    expect(result.current.state.k).toBe(0);
  });

  it('restarts when Auto is picked after all six', async () => {
    const { result } = await renderHook(() => useShootTimeline());
    await act(() => jest.advanceTimersByTime(SHOOT_STEP * 6 * TICK_MS));
    expect(result.current.view.done).toBe(true);
    await act(() => result.current.pickMode('Auto'));
    expect(result.current.state).toMatchObject({ current: 0, done: [], k: 0 });
  });
});

describe('Angle Proof timeline', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('derives the four-shot view', () => {
    expect(deriveProofView(0)).toMatchObject({ counter: '1 / 4', angle: 'Front', chip: 'Match the outline', offTarget: true, ghostOpacity: 1 });
    expect(deriveProofView(PROOF_STEP * 4)).toMatchObject({ done: true, angle: 'All four', chip: 'Angle Proof ready', line: 'Every angle passed the pose check.', checks: [] });
    expect(deriveProofView(PROOF_STEP).shots[0].label).toBe('✓ Front');
  });

  it('records each shot and the shutter jumps to the check', async () => {
    const onRecordStart = jest.fn();
    const onRecordEnd = jest.fn();
    const { result } = await renderHook(() => useProofTimeline({ onRecordStart, onRecordEnd }));
    await act(() => result.current.shutter());
    expect(result.current.view.phase).toBe('check');
    await act(() => jest.advanceTimersByTime(PROOF_STEP * TICK_MS));
    expect(onRecordStart).toHaveBeenCalledWith('Front');
    expect(onRecordEnd).toHaveBeenCalledWith('Front', true);
    await act(() => jest.advanceTimersByTime(PROOF_STEP * 3 * TICK_MS));
    expect(result.current.view.done).toBe(true);
    expect(onRecordEnd).toHaveBeenCalledTimes(4);
  });
});

describe('clips', () => {
  it('upserts per angle into the draft and into the proof store', () => {
    draft.reset();
    saveDraftClip('Walk', 'file:///b.mov', 2500);
    saveDraftClip('Front', undefined, 2500);
    saveDraftClip('Front', 'file:///a.mov', 2500);
    expect(draft.get().clips).toEqual([
      { angle: 'Front', uri: 'file:///a.mov', durationMs: 2500 },
      { angle: 'Walk', uri: 'file:///b.mov', durationMs: 2500 },
    ]);
    expect(draft.get().selectedClips).toEqual(['Walk', 'Front']);
    clearDraftClip('Front');
    expect(draft.get().clips.map((c) => c.angle)).toEqual(['Walk']);
    proof.reset();
    saveProofClip('Side', undefined, 1800);
    expect(proof.get().clips).toEqual([{ angle: 'Side', uri: undefined, durationMs: 1800 }]);
  });
});

describe('useCamera under Jest', () => {
  it('never loads the native module and records mock clips', async () => {
    expect(cameraModuleAvailable).toBe(false);
    const { result } = await renderHook(() => useCamera());
    expect(result.current.status).toBe('mock');
    const onFinished = jest.fn();
    await act(() => result.current.startRecording(onFinished));
    await act(() => result.current.stopRecording());
    expect(onFinished).toHaveBeenCalledWith(undefined);
    await act(() => result.current.flip());
    expect(result.current.position).toBe('front');
  });
});
