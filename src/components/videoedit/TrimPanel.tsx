import React from 'react';
import { View } from 'react-native';
import { CLIP_MAX, CLIP_MIN, Clip, TRANSITIONS, clipId, clipStart, effLen, round1, toolLabel } from './model';
import { Editor } from './useEditor';
import { OptionChips, Panel, PanelHead, PillButton, Stepper } from './bits';

export interface TrimPanelProps {
  editor: Editor;
  /** Playhead in seconds, so "Split at playhead" can cut where the video is paused. */
  head: number;
}

/**
 * The Trim tool for the selected clip: length in half-second steps (0.5–15 s),
 * split, duplicate, reorder, delete, and the transition into the next clip.
 */
export function TrimPanel({ editor, head }: TrimPanelProps) {
  const { s, push } = editor;
  const clips = s.clips;
  const sel = Math.min(s.sel, clips.length - 1);
  const c = clips[sel];

  const setClips = (fn: (cl: Clip[]) => { sel?: number } | void) =>
    push((p) => {
      const cl = p.clips.map((x) => ({ ...x }));
      const r = fn(cl) || {};
      return { clips: cl, ...r };
    });

  // Cuts where the playhead sits inside this clip when both halves stay ≥ 0.5 s; otherwise in half, as designed.
  const splitClip = () =>
    setClips((cl) => {
      const x = cl[sel];
      if (x.len < 1) return;
      const whole = x.len;
      const start = clipStart(cl, sel);
      const into = round1((head - start) * x.speed);
      const first = into >= CLIP_MIN && whole - into >= CLIP_MIN ? into : whole / 2;
      x.len = first;
      cl.splice(sel + 1, 0, {
        ...x,
        id: clipId(),
        label: `${x.label} b`,
        len: round1(whole - first),
      });
    });

  return (
    <Panel name={toolLabel('trim')}>
      <PanelHead>{`${c.label} · clip ${sel + 1} of ${clips.length}`}</PanelHead>
      <Stepper
        title="Length"
        value={`${round1(c.len)}s`}
        lessLabel="Less length"
        moreLabel="More length"
        onLess={() =>
          setClips((cl) => {
            cl[sel].len = Math.max(CLIP_MIN, cl[sel].len - 0.5);
          })
        }
        onMore={() =>
          setClips((cl) => {
            cl[sel].len = Math.min(CLIP_MAX, cl[sel].len + 0.5);
          })
        }
      />
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 8,
          paddingTop: 4,
        }}
      >
        <PillButton title="Split at playhead" onPress={splitClip} />
        <PillButton
          title="Duplicate"
          onPress={() =>
            setClips((cl) => {
              cl.splice(sel + 1, 0, { ...cl[sel], id: clipId() });
              return { sel: sel + 1 };
            })
          }
        />
        <PillButton
          title="Move earlier"
          disabled={sel === 0}
          onPress={() =>
            setClips((cl) => {
              const [x] = cl.splice(sel, 1);
              cl.splice(sel - 1, 0, x);
              return { sel: sel - 1 };
            })
          }
        />
        <PillButton
          title="Move later"
          disabled={sel >= clips.length - 1}
          onPress={() =>
            setClips((cl) => {
              const [x] = cl.splice(sel, 1);
              cl.splice(sel + 1, 0, x);
              return { sel: sel + 1 };
            })
          }
        />
        <PillButton
          title="Delete"
          destructive
          disabled={clips.length < 2}
          onPress={() =>
            setClips((cl) => {
              cl.splice(sel, 1);
              return { sel: Math.max(0, sel - 1) };
            })
          }
        />
      </View>
      <PanelHead>Transition into the next clip</PanelHead>
      <OptionChips options={TRANSITIONS} selected={s.trans} onPick={(t) => push({ trans: t })} accessibilityLabel="Transition" />
    </Panel>
  );
}

/** Seconds the selected clip plays for, for callers that show it elsewhere. */
export const selectedLength = (clips: readonly Clip[], sel: number) => round1(effLen(clips[Math.min(sel, clips.length - 1)]));
