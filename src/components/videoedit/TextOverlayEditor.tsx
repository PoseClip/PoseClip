import React from 'react';
import { View } from 'react-native';
import { ChipRow, Field, Press } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { COLORS, SIZE_OPTIONS, TEXT_BGS, TEXT_SPANS, TextStyleChoice, fontStyleFor, toolLabel } from './model';
import { Editor } from './useEditor';
import { FontChips, OptionChips, Panel, PanelHead, PillButton } from './bits';

let textId = 1;

/**
 * The Text tool: type a line, pick its font, size, color, background and how
 * long it shows, add it to the video, then restyle or remove the lines added.
 * While a line is being restyled the pickers edit that line instead of the draft.
 */
export function TextOverlayEditor({ editor }: { editor: Editor }) {
  const { s, set, push } = editor;
  const sel = Math.min(s.sel, s.clips.length - 1);
  const editing = s.edit !== null ? s.texts[s.edit] : undefined;
  const cur: TextStyleChoice = editing ?? {
    f: s.tf,
    z: s.tsz,
    c: s.tcol,
    b: s.tbg,
  };
  const noDraft = !s.draft.trim();

  const setStyle = (o: Partial<TextStyleChoice>) => {
    if (editing) {
      push((p) => ({
        texts: p.texts.map((x, j) => (j === p.edit ? { ...x, ...o } : x)),
      }));
    } else {
      set({
        ...(o.f ? { tf: o.f } : {}),
        ...(o.z ? { tsz: o.z } : {}),
        ...(o.c ? { tcol: o.c } : {}),
        ...(o.b ? { tbg: o.b } : {}),
      });
    }
  };

  const addText = () => {
    if (noDraft) return;
    push((p) => ({
      texts: p.texts.concat([
        {
          id: `text-${textId++}`,
          t: p.draft.trim(),
          span: p.span,
          clipId: p.clips[sel]?.id ?? '',
          f: p.tf,
          z: p.tsz,
          c: p.tcol,
          b: p.tbg,
        },
      ]),
      draft: '',
      edit: null,
    }));
  };

  return (
    <Panel name={toolLabel('text')}>
      <Field label="Add text" value={s.draft} onChangeText={(v) => set({ draft: v })} placeholder="Thrifted jacket, $18" returnKeyType="done" onSubmitEditing={addText} />
      <PanelHead>{editing ? `Styling “${editing.t}”` : 'Text style'}</PanelHead>
      <PanelHead>Font</PanelHead>
      <FontChips selected={cur.f} onPick={(f) => setStyle({ f })} accessibilityLabel="Font" />
      <PanelHead>Size</PanelHead>
      <OptionChips
        options={SIZE_OPTIONS.map((o) => o.label)}
        selected={SIZE_OPTIONS.find((o) => o.key === cur.z)?.label ?? 'Medium'}
        onPick={(l) => {
          const z = SIZE_OPTIONS.find((o) => o.label === l)?.key;
          if (z) setStyle({ z });
        }}
        accessibilityLabel="Text size"
      />
      <PanelHead>Color</PanelHead>
      <ChipRow accessibilityLabel="Text color" role="radiogroup" style={{ columnGap: 8 }}>
        {COLORS.map((c) => {
          const on = cur.c === c.name;
          return (
            <Press
              key={c.name}
              accessibilityRole="radio"
              accessibilityLabel={c.name}
              accessibilityState={{ selected: on, checked: on }}
              onPress={() => setStyle({ c: c.name })}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: c.hex,
                borderWidth: on ? 3 : 1,
                borderColor: on ? color.ink : color.lineStrong,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {on ? (
                <View
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                    borderRadius: 22,
                    borderWidth: 2,
                    borderColor: color.paper,
                  }}
                />
              ) : null}
            </Press>
          );
        })}
      </ChipRow>
      <PanelHead>Background</PanelHead>
      <OptionChips options={TEXT_BGS} selected={cur.b} onPick={(b) => setStyle({ b })} accessibilityLabel="Text background" />
      <PanelHead>Show it for</PanelHead>
      <OptionChips options={TEXT_SPANS} selected={s.span} onPick={(span) => set({ span })} accessibilityLabel="Show text for" />

      <Press
        accessibilityState={{ disabled: noDraft }}
        onPress={addText}
        style={{
          height: 48,
          borderRadius: 24,
          backgroundColor: noDraft ? color.line : color.ink,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Label letterSpacing={2} color={noDraft ? color.sub : color.paper}>
          Add to video
        </Label>
      </Press>

      {s.texts.map((x, i) => {
        const isEditing = s.edit === i;
        const clip = s.clips.find((c) => c.id === x.clipId);
        const where = x.span === 'Whole video' ? 'whole video' : `on ${clip ? clip.label : 'a clip'}`;
        const sizeWord = SIZE_OPTIONS.find((o) => o.key === x.z)?.word ?? 'medium';
        return (
          <View
            key={x.id}
            style={{
              minHeight: 52,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              borderBottomWidth: 1,
              borderBottomColor: color.line,
            }}
          >
            <View style={{ flex: 1, gap: 2, minWidth: 0 }}>
              <Text size={15} numberOfLines={1} style={fontStyleFor(x.f)}>
                {x.t}
              </Text>
              <Text size={12} color={color.sub}>
                {`${x.f} · ${sizeWord} · ${where}`}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <PillButton
                title={isEditing ? 'Done' : 'Style'}
                selected={isEditing}
                pressed={isEditing}
                accessibilityLabel={`Change style of ${x.t}`}
                onPress={() => set({ edit: isEditing ? null : i, tab: 'text' })}
              />
              <PillButton
                title="Remove"
                accessibilityLabel={`Remove ${x.t}`}
                onPress={() =>
                  push((p) => ({
                    texts: p.texts.filter((_, j) => j !== i),
                    edit: null,
                  }))
                }
              />
            </View>
          </View>
        );
      })}
    </Panel>
  );
}
