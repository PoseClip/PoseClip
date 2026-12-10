import React from 'react';
import { SwitchRow } from '@/components/settings';
import { CAPTION_STYLES, LANGS, toolLabel } from './model';
import { Editor } from './useEditor';
import { Note, OptionChips, Panel, PanelHead } from './bits';

/** The Captions tool: auto captions on or off, their language and style. */
export function CaptionsPanel({ editor }: { editor: Editor }) {
  const { s, set, push } = editor;
  return (
    <Panel name={toolLabel('captions')}>
      <SwitchRow title="Auto captions" detail="Turns what you say into on-screen text" value={s.caps} onValueChange={(v) => push({ caps: v })} />
      {s.caps ? (
        <>
          <PanelHead>Language</PanelHead>
          <OptionChips options={LANGS} selected={s.lang} onPick={(lang) => set({ lang })} accessibilityLabel="Caption language" />
          <PanelHead>Caption style</PanelHead>
          <OptionChips options={CAPTION_STYLES} selected={s.capStyle} onPick={(capStyle) => push({ capStyle })} accessibilityLabel="Caption style" />
        </>
      ) : null}
      <Note>Captions help people watching with the sound off and people who are deaf or hard of hearing. You can fix any word before you post.</Note>
    </Panel>
  );
}
