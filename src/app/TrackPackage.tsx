import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { Screen, ScreenScroll, Header, Press, Button, Row, Sheet, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { SwitchRow, Pill } from '@/components/settings';
import { MapSketch, Timeline, TimelineStep, Swatch, SectionHead, ORDER_48213 } from '@/components/orders';

/**
 * Shop 6 · Track package (design/TrackPackage.dc.html).
 * Order eyebrow, stage headline (Arriving Monday / Out for delivery / Delivered), the map
 * sketch with the route drawn as far as the package has come, carrier + tracking number
 * with Copy (phone clipboard), proof of delivery once delivered, the tracking history,
 * "Tell me when" alert switches, Delivery notes (inline sheet: three suggestion chips, a
 * 140-character note, Save note → "Note added ✓" and the note card) and Message seller
 * (→ Chat). The dashed "Prototype: …" button cycles the stages as the design draws it.
 *
 * Search params:
 *   stage  arriving | out | delivered   (default arriving)   e.g. /TrackPackage?stage=delivered
 */
const STAGES = [
  { key: 'arriving', head: 'Arriving Monday', sub: 'Dec 8, by 8 PM · On time', progress: 0.55 },
  { key: 'out', head: 'Out for delivery', sub: 'Today by 8 PM · 11 stops away', progress: 0.85 },
  { key: 'delivered', head: 'Delivered', sub: 'Today at 2:14 PM · Front door', progress: 1 },
] as const;
const BASE: TimelineStep[] = [
  { label: 'Departed facility', meta: 'Secaucus, NJ · Dec 3, 4:12 AM' },
  { label: 'Arrived at facility', meta: 'Secaucus, NJ · Dec 2, 9:40 PM' },
  { label: 'Picked up by UPS', meta: 'Brooklyn, NY · Dec 2, 3:15 PM' },
  { label: 'Label created', meta: 'Maison Verre · Dec 2, 11:02 AM' },
  { label: 'Order placed', meta: 'Dec 1, 6:48 PM' },
];
const CHIPS = ['Leave with the doorman', 'Buzz 3B, I’m home', 'Don’t leave outside'];
const NOTE_MAX = 140;

export default function TrackPackageScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ stage?: string }>();
  const initial = Math.max(
    0,
    STAGES.findIndex((s) => s.key === params.stage),
  );
  const [stage, setStage] = useState(initial);
  const [copied, setCopied] = useState(false);
  const [ofd, setOfd] = useState(true);
  const [del, setDel] = useState(true);
  const [notesOpen, setNotesOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [note, setNote] = useState('');
  const order = ORDER_48213;
  const st = STAGES[stage];

  const events: TimelineStep[] = [...(stage >= 2 ? [{ label: 'Delivered', meta: 'Front door · Dec 8, 2:14 PM' }] : []), ...(stage >= 1 ? [{ label: 'Out for delivery', meta: 'Brooklyn, NY · Dec 8, 7:05 AM' }] : []), ...BASE];

  const copy = async () => {
    await Clipboard.setStringAsync(order.tracking ?? '');
    setCopied(true);
  };
  const addChip = (label: string) => setDraft((d) => (d ? d.replace(/\s*$/, '') + '. ' : '') + label);
  const saveNote = () => {
    setNote(draft.trim());
    setNotesOpen(false);
  };

  return (
    <Screen>
      <Header backHref="/Orders" />
      <ScreenScroll>
        <Rise>
          <View style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: color.ink }}>
            <Label color={color.sub}>
              Order {order.number} · {order.seller}
            </Label>
            <Display lineHeight={1.1} style={{ marginTop: 4 }} accessibilityRole="header" accessibilityLiveRegion="polite">
              {st.head}
            </Display>
            <Text size={14} color={color.body} style={{ marginTop: 4 }}>
              {st.sub}
            </Text>
          </View>
          <MapSketch progress={st.progress} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <View>
              <Text size={14} weight={500}>
                {order.carrier}
              </Text>
              <Text size={12} color={color.sub}>
                {order.tracking}
              </Text>
            </View>
            <Pill title={copied ? 'Copied' : 'Copy'} tone="outline" onPress={copy} accessibilityLabel={copied ? 'Tracking number copied' : 'Copy tracking number'} />
          </View>

          {stage === 2 ? (
            <View accessible accessibilityLabel="Proof of delivery. Left at the front door, 2:14 PM. Not here? Tell us within 48 hours." style={{ marginTop: 14, marginHorizontal: 16, flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: color.surface, padding: 10 }}>
              <Swatch width={96} height={96}>
                <View style={{ position: 'absolute', left: 18, bottom: 12, width: 60, height: 40, backgroundColor: '#D6C3A8', borderWidth: 1, borderColor: '#8F7A5C' }} />
              </Swatch>
              <Text size={13} lineHeight={1.5} color={color.body} style={{ flex: 1 }}>
                <Text size={13} weight={500}>
                  Proof of delivery
                </Text>
                {'\n'}Left at the front door, 2:14 PM. Not here? Tell us within 48 hours.
              </Text>
            </View>
          ) : null}

          <Timeline variant="history" steps={events} accessibilityLabel="Tracking history" style={{ paddingTop: 14, paddingHorizontal: 16, paddingBottom: 4 }} />

          <View accessibilityLabel="Delivery alerts" style={{ paddingHorizontal: 16, paddingTop: 4 }}>
            <SectionHead title="Tell me when" />
            <SwitchRow title="Out for delivery" value={ofd} onValueChange={setOfd} accessibilityLabel="Out for delivery alert" />
            <SwitchRow title="Delivered, with photo" value={del} onValueChange={setDel} accessibilityLabel="Delivered alert" />
            <Row title="Delays or problems" right={<Text size={12} color={color.sub}>Always on</Text>} />
          </View>

          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingTop: 18, paddingBottom: 12 }}>
            <View style={{ flex: 1 }}>
              <Button title={note ? 'Note added ✓' : 'Delivery notes'} variant={note ? 'filled' : 'outline'} onPress={() => { setDraft(note); setNotesOpen(true); }} />
            </View>
            <View style={{ flex: 1 }}>
              <Button title="Message seller" variant="outline" onPress={() => router.push('/Chat')} />
            </View>
          </View>
          {note && !notesOpen ? (
            <View accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, marginBottom: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface, gap: 2 }}>
              <Label color={color.sub}>Note for the courier · sent to UPS</Label>
              <Text size={13} lineHeight={1.4}>
                {note}
              </Text>
            </View>
          ) : null}
          <View style={{ paddingHorizontal: 16, paddingBottom: 28 }}>
            <Press accessibilityLabel={`Prototype: ${['show out for delivery', 'show delivered', 'start over'][stage]}`} pressScale={0.98} onPress={() => setStage((s) => (s + 1) % 3)} style={{ minHeight: 44, borderWidth: 1, borderStyle: 'dashed', borderColor: color.muted, alignItems: 'center', justifyContent: 'center' }}>
              <Label letterSpacing={1.6} color={color.sub}>
                Prototype: {['show out for delivery', 'show delivered', 'start over'][stage]}
              </Label>
            </Press>
          </View>
        </Rise>
      </ScreenScroll>

      <Sheet inline visible={notesOpen} onClose={() => setNotesOpen(false)} title="Delivery notes">
        <View style={{ gap: 12 }}>
          <Text size={22} weight={300} accessibilityRole="header">
            Delivery notes
          </Text>
          <Text size={13} lineHeight={1.45} color={color.sub}>
            For the UPS driver on this delivery only. Don’t add door codes you wouldn’t share.
          </Text>
          <ChipRow role="list" accessibilityLabel="Suggested notes" style={{ columnGap: 6 }}>
            {CHIPS.map((c) => (
              <Chip key={c} label={c} role="button" size="s" onPress={() => addChip(c)} />
            ))}
          </ChipRow>
          <View style={{ gap: 6 }}>
            <Label letterSpacing={1.5} color={color.sub}>
              Note
            </Label>
            <TextInput
              accessibilityLabel="Note"
              value={draft}
              onChangeText={(t) => setDraft(t.slice(0, NOTE_MAX))}
              maxLength={NOTE_MAX}
              multiline
              numberOfLines={3}
              placeholder="e.g. Leave with the doorman"
              placeholderTextColor={color.placeholder}
              selectionColor={color.oxblood}
              style={{ minHeight: 84, borderWidth: 1, borderColor: color.lineStrong, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, fontSize: 15, fontFamily: font.regular, color: color.ink, textAlignVertical: 'top' }}
            />
          </View>
          <Text size={12} color={color.sub} align="right" accessibilityLiveRegion="polite">
            {NOTE_MAX - draft.length} characters left
          </Text>
          <Button title="Save note" onPress={saveNote} />
        </View>
      </Sheet>
    </Screen>
  );
}
