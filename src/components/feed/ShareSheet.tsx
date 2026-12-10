import React, { useState } from 'react';
import { Linking, Share, View } from 'react-native';
import { Href } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sheet, Press, Icon, Button } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ShareSheetProps {
  visible: boolean;
  onClose: () => void;
  /** Dialog title; the design uses "Share look". */
  title?: string;
  /** Link to share; copied by "Copy link" and passed to the system sheet. */
  url?: string;
  /** Message for the system share sheet. */
  message?: string;
  /** "Send in a POSECLIP message" destination. */
  messageHref?: Href;
}

type Target = { label: string; mono: string; done: string; run: (url: string, message: string) => Promise<unknown> };

const TARGETS: Target[] = [
  { label: 'Copy link', mono: '⧉', done: 'Link copied', run: (url) => Clipboard.setStringAsync(url) },
  { label: 'Messages', mono: 'Msg', done: 'Opening Messages…', run: (url, message) => Linking.openURL(`sms:&body=${encodeURIComponent(`${message} ${url}`)}`) },
  { label: 'Instagram', mono: 'IG', done: 'Opening Instagram Stories…', run: () => Linking.openURL('instagram-stories://share') },
  { label: 'TikTok', mono: 'TT', done: 'Opening TikTok…', run: () => Linking.openURL('tiktok://') },
  { label: 'More', mono: '•••', done: 'Opening the iPhone share sheet…', run: (url, message) => Share.share({ message, url }) },
];

/**
 * Share sheet (design/Main.dc.html, Look.dc.html): Copy link, Messages,
 * Instagram, TikTok and More (the phone's own share sheet), plus
 * "Send in a POSECLIP message". Status line reads the design's copy.
 */
export function ShareSheet({ visible, onClose, title = 'Share look', url = 'https://poseclip.com/look/cream-tailoring', message = 'Cream Tailoring by noor.wears on POSECLIP', messageHref = '/NewMessage' }: ShareSheetProps) {
  const insets = useSafeAreaInsets();
  const [msg, setMsg] = useState('');
  // The design clears the status line each time the sheet opens; clearing on close does the same.
  const close = () => {
    setMsg('');
    onClose();
  };

  const pick = (t: Target) => {
    setMsg(t.done);
    t.run(url, message).catch(() => undefined);
  };

  return (
    <Sheet inline visible={visible} onClose={close} title={title} handle={false} style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 18, paddingBottom: Math.max(insets.bottom, 34) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Label letterSpacing={1.5} color={color.sub} accessibilityRole="header">
          {title}
        </Label>
        <Press accessibilityLabel="Close" onPress={close} style={{ width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={18} color={color.ink} strokeWidth={1.6} />
        </Press>
      </View>
      <View style={{ marginTop: 8, flexDirection: 'row', gap: 6 }}>
        {TARGETS.map((t) => (
          <Press key={t.label} accessibilityLabel={t.label} onPress={() => pick(t)} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
            <View accessible={false} style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={13} weight={500}>
                {t.mono}
              </Text>
            </View>
            <Text size={11} numberOfLines={1}>
              {t.label}
            </Text>
          </Press>
        ))}
      </View>
      <Button title="Send in a POSECLIP message" variant="outline" href={messageHref} onPress={close} style={{ marginTop: 16, height: 48, borderRadius: 24 }} />
      <Text size={13} color={color.success} align="center" accessibilityLiveRegion="polite" style={{ marginTop: 10, minHeight: 18 }}>
        {msg}
      </Text>
      <Text size={11} lineHeight={1.45} color={color.sub} align="center" style={{ marginTop: 2 }}>
        Shared links keep the “Earns commission” label on looks with paid tags.
      </Text>
    </Sheet>
  );
}
