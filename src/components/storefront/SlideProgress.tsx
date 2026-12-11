import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

export interface SlideProgressProps {
  /** Number of pages. */
  count: number;
  /** Current page. */
  index: number;
  playing: boolean;
  /** Seconds per page. */
  seconds: number;
  /** Bumped whenever the page restarts; the strip keys itself on it so the bar refills from 0. */
  restartKey: number;
  /** Called when the current page's bar fills. */
  onDone: () => void;
  /** Light bars for dark pages. */
  dark?: boolean;
}

const STEP_MS = 50;

/**
 * The storefront's story-style progress: one 2 pt segment per page, done pages
 * full, the current page filling over `seconds`. Holds its own timer so only
 * this strip re-renders while a page plays.
 */
export function SlideProgress(props: SlideProgressProps) {
  return <Strip key={`${props.index}-${props.restartKey}`} {...props} />;
}

function Strip({ count, index, playing, seconds, onDone, dark }: SlideProgressProps) {
  const [prog, setProg] = useState(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setProg((p) => {
        const next = p + STEP_MS / 1000 / seconds;
        if (next >= 1) {
          clearInterval(t);
          setTimeout(() => done.current(), 0);
          return 1;
        }
        return next;
      });
    }, STEP_MS);
    return () => clearInterval(t);
  }, [playing, seconds]);

  const track = dark ? 'rgba(255,255,255,.3)' : 'rgba(26,26,26,.2)';
  const fill = dark ? '#FFFFFF' : '#1A1A1A';
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ flexDirection: 'row', gap: 4 }}>
      {Array.from({ length: count }, (_, k) => (
        <View key={k} style={{ flex: 1, height: 2, backgroundColor: track, overflow: 'hidden' }}>
          <View style={{ height: 2, backgroundColor: fill, width: `${k < index ? 100 : k === index ? Math.round(prog * 100) : 0}%` }} />
        </View>
      ))}
    </View>
  );
}
