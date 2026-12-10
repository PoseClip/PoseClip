import { useCallback, useEffect, useState } from 'react';
import { Easing, ReduceMotion, SharedValue, cancelAnimation, runOnJS, useAnimatedReaction, useSharedValue, withTiming } from 'react-native-reanimated';
import { Clip, clipAt, clipStart, totalLen } from './model';

export interface Playback {
  /** Playhead in seconds of the whole video. Drive a real player from this. */
  progress: SharedValue<number>;
  playing: boolean;
  toggle: () => void;
  stop: () => void;
  /** Playhead in seconds: sampled at 10 Hz while playing, the selected clip's start when paused. */
  head: number;
  /** Clip under the playhead while playing; the selected clip when paused. */
  headClip: number;
  total: number;
  /** Where the selected clip starts. */
  selStart: number;
}

/**
 * The preview's clock. There is no video yet, so a linear timing animation
 * stands in for the player: play runs `progress` from the playhead to the end
 * in real time, pause cancels it, and while paused the playhead sits at the
 * start of the selected clip. Any edit to the clips stops playback.
 * The playhead is content, not decoration, so it ignores Reduce Motion.
 */
export function usePlayback(clips: Clip[], sel: number): Playback {
  const total = totalLen(clips);
  const selStart = clipStart(clips, sel);
  const progress = useSharedValue(selStart);
  const [playing, setPlaying] = useState(false);
  const [sampled, setSampled] = useState(selStart);

  // An edit to the clips (new array) stops playback: the derived-state pattern, not an effect.
  const [prevClips, setPrevClips] = useState(clips);
  if (clips !== prevClips) {
    setPrevClips(clips);
    if (playing) setPlaying(false);
  }

  // While paused the shared value follows the selection, so a player picks up from the selected clip.
  useEffect(() => {
    if (playing) return;
    cancelAnimation(progress);
    progress.set(selStart);
  }, [playing, selStart, progress]);

  const stop = useCallback(() => setPlaying(false), []);

  const toggle = useCallback(() => {
    if (playing) {
      setPlaying(false);
      return;
    }
    let from = progress.get();
    if (from >= total - 0.05) from = 0;
    progress.set(from);
    setSampled(from);
    setPlaying(true);
    progress.set(
      withTiming(total, { duration: Math.max(1, (total - from) * 1000), easing: Easing.linear, reduceMotion: ReduceMotion.Never }, (finished) => {
        if (finished) runOnJS(stop)();
      }),
    );
  }, [playing, progress, total, stop]);

  useAnimatedReaction(
    () => Math.round(progress.get() * 10),
    (v, prev) => {
      if (v !== prev) runOnJS(setSampled)(v / 10);
    },
    [progress],
  );

  const head = playing ? sampled : selStart;
  return { progress, playing, toggle, stop, head, headClip: playing ? clipAt(clips, head) : sel, total, selStart };
}
