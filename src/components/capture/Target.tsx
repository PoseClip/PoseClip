import React, { useCallback, useRef } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type OnTarget = (id: string, rect: Rect) => void;

/**
 * Wraps a piece of UI a coach-mark tour points at, reporting where it sits in
 * the window after layout. Without `onTarget` it is a plain View.
 */
export function Target({ id, onTarget, style, children }: { id: string; onTarget?: OnTarget; style?: StyleProp<ViewStyle>; children: React.ReactNode }) {
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const measure = useCallback(() => {
    if (!onTarget) return;
    ref.current?.measureInWindow((x, y, w, h) => onTarget(id, { x, y, w, h }));
  }, [id, onTarget]);
  return (
    <View ref={ref} style={style} onLayout={onTarget ? measure : undefined} collapsable={false}>
      {children}
    </View>
  );
}
