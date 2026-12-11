import React from 'react';
import { FILTERS, toolLabel } from './model';
import { Editor, EditorSnapshot } from './useEditor';
import { OptionChips, Panel, PanelHead, Stepper } from './bits';

const signed = (n: number) => `${n > 0 ? '+' : ''}${n}`;

/** The Adjust tool: five filters and brightness, contrast and warmth from −50 to +50 in steps of 10. */
export function AdjustPanel({ editor }: { editor: Editor }) {
  const { s, push } = editor;
  const step = (k: 'bri' | 'con' | 'warm', d: number) => () =>
    push((p: EditorSnapshot) => ({
      [k]: Math.max(-50, Math.min(50, p[k] + d)),
    }));
  return (
    <Panel name={toolLabel('adjust')}>
      <PanelHead>Filter</PanelHead>
      <OptionChips options={FILTERS} selected={s.filter} onPick={(filter) => push({ filter })} accessibilityLabel="Filter" />
      <Stepper title="Brightness" value={signed(s.bri)} lessLabel="Less brightness" moreLabel="More brightness" onLess={step('bri', -10)} onMore={step('bri', 10)} />
      <Stepper title="Contrast" value={signed(s.con)} lessLabel="Less contrast" moreLabel="More contrast" onLess={step('con', -10)} onMore={step('con', 10)} />
      <Stepper title="Warmth" value={signed(s.warm)} lessLabel="Less warmth" moreLabel="More warmth" onLess={step('warm', -10)} onMore={step('warm', 10)} />
    </Panel>
  );
}
