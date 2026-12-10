import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SheetScreen, Row, Button, Press } from '@/ui';
import { Text, Display, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SwitchRow } from '@/components/settings';
import { useSheetNav } from '@/components/social';
import { threadById } from '@/components/inbox';

/**
 * Message thread · options (design/ChatOptions.dc.html), a transparent-modal sheet over Chat.
 * Menu: View shop (→ Designer / profile), Mute this chat (switch), Report this chat (→ Report),
 * Block <name> → inline confirm (the design's own copy, which covers open orders) → done
 * with Back to inbox (→ Inbox) and Blocked and muted (→ BlockedAccounts). Cancel closes.
 *
 * Search params:
 *   thread — the Inbox thread id the sheet is about (default 'lune', Lune Atelier)
 */
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
/** The design's block red (one-off, not the oxblood token). */
const BLOCK_RED = '#B3261E';

export default function ChatOptionsScreen() {
  const params = useLocalSearchParams<{ thread?: string | string[] }>();
  const { person: p } = threadById(first(params.thread));
  const nav = useSheetNav({ under: '/Chat' });
  const [step, setStep] = useState<'menu' | 'confirm' | 'done'>('menu');
  const [muted, setMuted] = useState(false);
  const isShop = p.profileHref === '/Designer';

  return (
    <SheetScreen title="Chat options" maxHeight={0.9}>
      {step === 'menu' ? (
        <View>
          <Label weight={500} color={color.sub} accessibilityRole="header" style={{ marginBottom: 4 }}>
            {p.name}
          </Label>
          <Row title={isShop ? 'View shop' : 'View profile'} minHeight={56} onPress={() => nav.toScreen(p.profileHref)} />
          <SwitchRow title="Mute this chat" detail={muted ? 'No alerts from this chat. Order updates still come through.' : 'Stop alerts from this chat'} value={muted} onValueChange={setMuted} minHeight={56} />
          <Row title="Report this chat" detail={`${p.name} won’t know you reported them`} minHeight={56} onPress={() => nav.toSheet('/Report')} />
          <Press pressScale={1} onPress={() => setStep('confirm')} style={{ minHeight: 56, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: color.line }}>
            <Text size={15} color={BLOCK_RED}>
              Block {p.name}
            </Text>
          </Press>
          <Button title="Cancel" variant="outline" style={{ marginTop: 14, height: 54, borderRadius: 27 }} onPress={nav.close} />
        </View>
      ) : step === 'confirm' ? (
        <View>
          <Display size={26} accessibilityRole="header" style={{ marginTop: 4 }}>
            Block {p.name}?
          </Display>
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
            They won’t be able to message you, see your looks or find your profile. Orders you’ve already placed still ship, and refunds and support still work.
          </Text>
          <Button title="Block" style={{ marginTop: 18, height: 54, borderRadius: 27, backgroundColor: BLOCK_RED }} onPress={() => setStep('done')} />
          <Button title="Cancel" variant="outline" style={{ marginTop: 8, height: 54, borderRadius: 27 }} onPress={() => setStep('menu')} />
        </View>
      ) : (
        <View accessibilityLiveRegion="polite">
          <Display size={26} accessibilityRole="header" style={{ marginTop: 4 }}>
            {p.name} is blocked
          </Display>
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
            You can unblock them anytime in Settings › Blocked and muted.
          </Text>
          <Button title="Back to inbox" style={{ marginTop: 18, height: 54, borderRadius: 27 }} onPress={() => nav.toRoot('/Inbox')} />
          <Button title="Blocked and muted" variant="outline" style={{ marginTop: 8, height: 54, borderRadius: 27 }} onPress={() => nav.toScreen('/BlockedAccounts')} />
        </View>
      )}
    </SheetScreen>
  );
}
