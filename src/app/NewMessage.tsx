import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Field, Button, BottomBar, Chip } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { PICK_PEOPLE, PersonPickRow, reachOf, threadForHandle } from '@/components/inbox';

/**
 * New message · pick who (design/NewMessage.dc.html).
 * "To" search over people and shops, picked names as removable pills, a Suggested /
 * Results list of checkbox rows, and a bottom bar whose button reads Chat, "Start group · n"
 * or the dimmed "Pick someone", with one line of fine print under it. Chat opens /Chat.
 *
 * Messaging rule (lib/rules/account canMessage): a person you can't message (under 18 and
 * doesn't follow you) is dimmed and can't be picked; one who takes requests gets the
 * design's "gets a message request first" line.
 *
 * Search params:
 *   q — prefill the To field, e.g. /NewMessage?q=mira
 */
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const BAR_H = 124;

export default function NewMessageScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ q?: string | string[] }>();
  const [q, setQ] = useState(first(params.q) ?? '');
  const [sel, setSel] = useState<string[]>([]);

  const needle = q.trim().toLowerCase();
  const list = PICK_PEOPLE.filter((p) => !needle || p.handle.includes(needle.replace('@', '')) || p.name.toLowerCase().includes(needle));
  const flip = (h: string) => setSel((s) => (s.includes(h) ? s.filter((x) => x !== h) : s.concat(h)));
  const picked = sel.map((h) => PICK_PEOPLE.find((p) => p.handle === h)!).filter(Boolean);
  const requestFirst = picked.find((p) => reachOf(p) === 'request');
  const cta = sel.length > 1 ? `Start group · ${sel.length}` : 'Chat';
  const fine = requestFirst ? `${requestFirst.name.split(' ')[0]} gets a message request first.` : sel.length > 1 ? 'Everyone in a group can see who’s in it.' : 'Pick one person, or several for a group.';

  return (
    <Screen>
      <Header backHref="/Inbox" backLabel="Back" />
      <ScreenScroll form bottomBar={BAR_H} keyboardDismissMode="on-drag">
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14, gap: 4 }}>
            <Label color={color.sub}>Inbox</Label>
            <Display size={32} accessibilityRole="header">
              New message
            </Display>
          </View>
          <View style={{ paddingHorizontal: 16 }}>
            <Field label="To" value={q} onChangeText={setQ} placeholder="Search people and shops" autoCapitalize="none" autoCorrect={false} autoFocus style={{ height: 48 }} />
          </View>
          {picked.length ? (
            <View accessibilityRole="list" accessibilityLabel="Picked" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingTop: 12, paddingHorizontal: 16 }}>
              {picked.map((p) => (
                <Chip key={p.handle} role="button" size="s" selected label={`${p.name.split(' ')[0]} ×`} accessibilityLabel={`Remove ${p.name.split(' ')[0]}`} onPress={() => flip(p.handle)} />
              ))}
            </View>
          ) : null}
          <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
            <Label color={color.sub} accessibilityRole="header">
              {needle ? 'Results' : 'Suggested'}
            </Label>
            <View accessibilityRole="list">
              {list.map((p, i) => (
                <PersonPickRow key={p.handle} name={p.name} meta={`@${p.handle} · ${p.meta}`} mono={p.mono} bg={p.bg} fg={p.fg} checked={sel.includes(p.handle)} locked={reachOf(p) === 'locked'} onToggle={() => flip(p.handle)} last={i === list.length - 1} />
              ))}
            </View>
            {list.length === 0 ? (
              <Text size={14} color={color.sub} style={{ paddingVertical: 16 }} accessibilityLiveRegion="polite">
                No one called “{q}”. Try a name or @handle.
              </Text>
            ) : null}
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16, minHeight: BAR_H, gap: 6 }}>
        {sel.length ? (
          <Button title={cta} size="l" style={{ height: 54, borderRadius: 27 }} onPress={() => router.push({ pathname: '/Chat', params: { thread: sel.length === 1 ? threadForHandle(sel[0])?.id ?? '' : '' } })} />
        ) : (
          <View accessible accessibilityLabel="Pick someone" accessibilityState={{ disabled: true }} style={{ height: 54, borderRadius: 27, backgroundColor: '#EDEDEA', alignItems: 'center', justifyContent: 'center' }}>
            <Label letterSpacing={2} color={color.placeholder}>
              Pick someone
            </Label>
          </View>
        )}
        <Text size={12} color={color.sub} align="center" accessibilityLiveRegion="polite">
          {fine}
        </Text>
      </BottomBar>
    </Screen>
  );
}
