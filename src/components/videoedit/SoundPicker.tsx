import React from 'react';
import { View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { SwitchRow } from '@/components/settings';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SoundSource, soundRules } from '@/lib/rules/music';
import type { Region } from '@/lib/rules/account';
import { toolLabel } from './model';
import { Editor, EditorSnapshot } from './useEditor';
import { Panel, PillButton, Stepper } from './bits';

export interface SoundPickerProps {
  editor: Editor;
  /** Where "Choose a sound" goes (the design: AddSound). */
  chooseHref: Href;
  /** The sound already on the draft, if any. */
  sound?: { title: string; source: SoundSource } | null;
  region: Region;
}

/**
 * The Sound tool: music from POSECLIP's licensed library (chosen on AddSound),
 * how much original audio stays, and a voiceover switch. The licensed-library
 * rule from src/lib/rules/music.ts decides what a sound allows.
 */
export function SoundPicker({ editor, chooseHref, sound, region }: SoundPickerProps) {
  const { s, push } = editor;
  const router = useRouter();
  const rules = sound ? soundRules(sound.source, region) : null;
  const step = (d: number) => () =>
    push((p: EditorSnapshot) => ({
      orig: Math.max(0, Math.min(100, p.orig + d)),
    }));
  return (
    <Panel name={toolLabel('sound')}>
      <View
        style={{
          minHeight: 56,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          borderBottomWidth: 1,
          borderBottomColor: color.line,
        }}
      >
        <View style={{ flex: 1, gap: 2 }}>
          <Text size={15}>Music</Text>
          <Text size={12} color={color.sub}>
            {sound ? sound.title : 'From POSECLIP’s licensed library only'}
          </Text>
          {rules && !rules.canSponsor ? (
            <Text size={12} color={color.warning}>
              This music can’t be sponsored or attached to listings
              {rules.muted ? ' and may be muted' : ''}.
            </Text>
          ) : null}
        </View>
        <PillButton title={sound ? 'Change sound' : 'Choose a sound'} accessibilityRole="link" onPress={() => router.push(chooseHref)} />
      </View>
      <Stepper title="Original audio" value={`${s.orig}%`} lessLabel="Less original audio" moreLabel="More original audio" onLess={step(-10)} onMore={step(10)} />
      <SwitchRow title="Voiceover" detail="Record over the video, e.g. for a GRWM" value={s.vo} onValueChange={(v) => push({ vo: v })} />
    </Panel>
  );
}
