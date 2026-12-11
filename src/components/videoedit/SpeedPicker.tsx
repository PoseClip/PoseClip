import React from 'react';
import { SwitchRow } from '@/components/settings';
import { SPEEDS, toolLabel } from './model';
import { Editor } from './useEditor';
import { Note, OptionChips, Panel, PanelHead } from './bits';

/** The Speed tool: 0.5× to 2× for the selected clip, or every clip at once. */
export function SpeedPicker({ editor }: { editor: Editor }) {
  const { s, set, push } = editor;
  const sel = Math.min(s.sel, s.clips.length - 1);
  const c = s.clips[sel];
  const labels = SPEEDS.map((x) => `${x}×`);
  return (
    <Panel name={toolLabel('speed')}>
      <PanelHead>{`${c.label} speed`}</PanelHead>
      <OptionChips
        options={labels}
        selected={`${c.speed}×`}
        onPick={(l) => {
          const x = SPEEDS[labels.indexOf(l)];
          push((p) => ({
            clips: p.clips.map((y, i) => (p.allSpeed || i === sel ? { ...y, speed: x } : y)),
          }));
        }}
        accessibilityLabel="Clip speed"
      />
      <Note>Slow a walk or a twirl down, speed a get-ready sequence up. Applies to the clip you picked in the timeline.</Note>
      <SwitchRow title="Apply to every clip" detail="Same speed for the whole video" value={s.allSpeed} onValueChange={(v) => set({ allSpeed: v })} />
    </Panel>
  );
}
