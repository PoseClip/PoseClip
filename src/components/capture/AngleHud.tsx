import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { OnTarget, Target } from './Target';

export interface SeenPillProps {
  label: string;
  /** Dark pill with an ember dot when the angle is seen; pale pill with a gray dot while looking. */
  on: boolean;
  bg?: string;
  fg?: string;
  dot?: string;
}

/** "Seeing Front" / "Looking for you" status pill at the top right of the viewfinder. */
export function SeenPill({ label, on, bg, fg, dot }: SeenPillProps) {
  const background = bg ?? (on ? color.ink : 'rgba(255,255,255,.8)');
  const text = fg ?? (on ? color.paper : color.ink);
  const dotColor = dot ?? (on ? color.ember : color.darkMuted);
  return (
    <View accessibilityRole="text" accessibilityLiveRegion="polite" style={{ height: 24, paddingHorizontal: 10, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: background }}>
      <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: dotColor }} />
      <Label letterSpacing={1.5} color={text}>
        {label}
      </Label>
    </View>
  );
}

/** "● Rec 1.2s" badge shown while a clip records. */
export function RecBadge({ secs, style }: { secs: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: color.oxblood, justifyContent: 'center' }, style]}>
      <Label letterSpacing={1.2} color={color.paper}>
        ● Rec {secs}
      </Label>
    </View>
  );
}

/** Small white/dark pill used for the Angle Proof pose checks ("✓ Full body"). */
export function CheckChip({ label, on }: { label: string; on: boolean }) {
  return (
    <View style={{ height: 22, paddingHorizontal: 8, borderRadius: 11, justifyContent: 'center', backgroundColor: on ? color.paper : 'rgba(0,0,0,.45)' }}>
      <Label letterSpacing={1} color={on ? color.ink : color.paper}>
        {on ? '✓' : '•'} {label}
      </Label>
    </View>
  );
}

export interface AngleHudProps {
  /** "2 / 6" */
  counter: string;
  /** "Auto" or "Set shots". */
  counterSuffix: string;
  seen: SeenPillProps;
  /** Recording seconds for the Rec badge; omit to hide it. */
  rec?: string | null;
  /** The big angle name and the prompt under it. */
  angle: string;
  line: string;
  /** Right inset for the prompt column: 110 leaves room for the ring, 16 when there is none. */
  promptRight?: number;
  /** Letter spacing of the angle name (Capture uses .5). */
  angleSpacing?: number;
  /** Extra content under the prompt (the pose-check chips). */
  children?: React.ReactNode;
  /** Reports where the status pill sits, for coach marks. */
  onTarget?: OnTarget;
}

/**
 * The text overlay of a capture viewfinder: counter and status pill along
 * the top, Rec badge, and the live angle name and prompt at the bottom left.
 */
export function AngleHud({ counter, counterSuffix, seen, rec, angle, line, promptRight = 110, angleSpacing, children, onTarget }: AngleHudProps) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
      <View style={{ position: 'absolute', top: 14, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label letterSpacing={1.5} color={color.ink}>
          {counter} · {counterSuffix}
        </Label>
        <Target id="seeing" onTarget={onTarget} style={{ margin: -6, padding: 6 }}>
          <SeenPill {...seen} />
        </Target>
      </View>
      {rec ? <RecBadge secs={rec} style={{ position: 'absolute', top: 46, left: 14 }} /> : null}
      <View accessibilityLiveRegion="polite" style={{ position: 'absolute', left: 16, right: promptRight, bottom: 16, gap: 2 }}>
        <Text size={30} weight={300} letterSpacing={angleSpacing} color={color.paper}>
          {angle}
        </Text>
        <Text size={13} color={color.line}>
          {line}
        </Text>
        {children}
      </View>
    </View>
  );
}
