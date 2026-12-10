import React from 'react';
import { View } from 'react-native';
import { Press } from '@/ui';
import { SwitchRow } from '@/components/settings';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { DAYS, DAY_LABELS, OVERLAY_STYLES, POSITIONS, STEPS, TEMPLATES, TemplateKey, toolLabel } from './model';
import { Editor } from './useEditor';
import { FontChips, OptionChips, Panel, PanelHead } from './bits';

/**
 * The Overlays tool: the seven templates in a three-column grid, then the
 * options each template brings (which day and the week strip, GRWM steps and
 * timer, prices on tags, time labels) and the title's style, font and position.
 */
export function TemplatePicker({ editor }: { editor: Editor }) {
  const { s, push } = editor;
  const tpl = s.tpl;
  return (
    <Panel name={toolLabel('overlay')}>
      <PanelHead>Overlay</PanelHead>
      <TemplateGrid selected={tpl} onPick={(k) => push({ tpl: k })} />

      {tpl === 'ootw' ? (
        <>
          <PanelHead>Which day</PanelHead>
          <OptionChips options={DAYS} selected={DAYS[s.day]} onPick={(d) => push({ day: DAYS.indexOf(d) })} accessibilityLabel="Which day" chipStyle={{ minWidth: 44, paddingHorizontal: 10 }} />
          <SwitchRow title="Show the week strip" detail="Mon to Sun, today highlighted" value={s.strip} onValueChange={(v) => push({ strip: v })} />
        </>
      ) : null}

      {tpl === 'grwm' ? (
        <>
          <PanelHead>Steps to tick off as you go</PanelHead>
          <OptionChips options={STEPS} role="checkbox" selected={(x) => !!s.steps[x]} onPick={(x) => push((p) => ({ steps: { ...p.steps, [x]: !p.steps[x] } }))} accessibilityLabel="GRWM steps" />
          <SwitchRow title="Show a timer" detail="Counts up while you get ready" value={s.timer} onValueChange={(v) => push({ timer: v })} />
        </>
      ) : null}

      {tpl === 'fit' || tpl === 'shop' ? <SwitchRow title="Show prices on tags" detail="From the pieces you tag next" value={s.prices} onValueChange={(v) => push({ prices: v })} /> : null}

      {tpl === 'day' ? (
        <>
          <PanelHead>Time labels</PanelHead>
          <OptionChips options={DAY_LABELS} role="checkbox" selected={(x) => !!s.dayl[x]} onPick={(x) => push((p) => ({ dayl: { ...p.dayl, [x]: !p.dayl[x] } }))} accessibilityLabel="Time labels" />
        </>
      ) : null}

      {tpl !== 'none' ? (
        <>
          <PanelHead>Style</PanelHead>
          <OptionChips options={OVERLAY_STYLES} selected={s.style} onPick={(x) => push({ style: x })} accessibilityLabel="Overlay style" />
          <PanelHead>Title font</PanelHead>
          <FontChips selected={s.ovFont} onPick={(f) => push({ ovFont: f })} accessibilityLabel="Overlay title font" />
          <PanelHead>Title position</PanelHead>
          <OptionChips options={POSITIONS} selected={s.pos} onPick={(x) => push({ pos: x })} accessibilityLabel="Title position" />
        </>
      ) : null}
    </Panel>
  );
}

/** Three tiles a row, 76 pt tall, a short mark over the template's name; the chosen one is ink. */
export function TemplateGrid({ selected, onPick }: { selected: TemplateKey; onPick: (key: TemplateKey) => void }) {
  const rows: (typeof TEMPLATES)[number][][] = [];
  TEMPLATES.forEach((t, i) => {
    if (i % 3 === 0) rows.push([]);
    rows[rows.length - 1].push(t);
  });
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Overlay template" style={{ gap: 8 }}>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row', gap: 8 }}>
          {row.map((t) => {
            const on = t.key === selected;
            return (
              <Press
                key={t.key}
                accessibilityRole="radio"
                accessibilityLabel={t.label}
                accessibilityState={{ selected: on, checked: on }}
                onPress={() => onPick(t.key)}
                pressScale={0.98}
                style={{
                  flex: 1,
                  minHeight: 76,
                  padding: 8,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: on ? color.ink : color.lineStrong,
                  backgroundColor: on ? color.ink : color.paper,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                <View style={{ height: 30, justifyContent: 'center' }}>
                  <Text size={11} weight={600} letterSpacing={1} color={on ? color.paper : color.ink}>
                    {t.swatch}
                  </Text>
                </View>
                <Text size={12} lineHeight={1.25} align="center" color={on ? color.paper : color.ink}>
                  {t.label}
                </Text>
              </Press>
            );
          })}
          {row.length < 3 ? Array.from({ length: 3 - row.length }).map((_, i) => <View key={`pad-${i}`} style={{ flex: 1 }} />) : null}
        </View>
      ))}
    </View>
  );
}
