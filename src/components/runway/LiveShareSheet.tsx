import React, { useState } from 'react';
import { Linking, Share, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sheet, Press } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

type Target = { label: string; mono: string; done: string; run: (url: string, message: string) => Promise<unknown> };

const TARGETS: Target[] = [
  { label: 'Copy link', mono: '⧉', done: 'Link copied', run: (url) => Clipboard.setStringAsync(url) },
  { label: 'Messages', mono: 'Msg', done: 'Opening Messages…', run: (url, message) => Linking.openURL(`sms:&body=${encodeURIComponent(`${message} ${url}`)}`) },
  { label: 'Instagram', mono: 'IG', done: 'Opening Instagram Stories…', run: () => Linking.openURL('instagram-stories://share') },
  { label: 'TikTok', mono: 'TT', done: 'Opening TikTok…', run: () => Linking.openURL('tiktok://') },
  { label: 'More', mono: '•••', done: 'Opening the iPhone share sheet…', run: (url, message) => Share.share({ message, url }) },
];

export interface LiveShareSheetProps {
  visible: boolean;
  onClose: () => void;
  url?: string;
  message?: string;
}

/**
 * "Share this live" (design/LiveNow.dc.html): 20 pt light title, five round
 * targets, a status line and the note that shared links keep the
 * “Paid partnership” label.
 */
export function LiveShareSheet({ visible, onClose, url = 'https://poseclip.com/live/maison-verre', message = 'Maison Verre is live on POSECLIP' }: LiveShareSheetProps) {
  const insets = useSafeAreaInsets();
  const [msg, setMsg] = useState('');
  const close = () => {
    setMsg('');
    onClose();
  };
  const pick = (t: Target) => {
    setMsg(t.done);
    t.run(url, message).catch(() => undefined);
  };
  return (
    <Sheet inline visible={visible} onClose={close} title="Share this live" style={{ borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 28) }}>
      <Text size={20} weight={300} accessibilityRole="header">
        Share this live
      </Text>
      <View style={{ flexDirection: 'row', gap: 14, marginTop: 14 }}>
        {TARGETS.map((t) => (
          <Press key={t.label} accessibilityLabel={t.label} onPress={() => pick(t)} style={{ alignItems: 'center', gap: 6 }}>
            <View accessible={false} style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={12}>{t.mono}</Text>
            </View>
            <Text size={11}>{t.label}</Text>
          </Press>
        ))}
      </View>
      <Text size={13} color={color.success} accessibilityLiveRegion="polite" style={{ minHeight: 18, marginTop: 8 }}>
        {msg}
      </Text>
      <Text size={12} color={color.sub}>
        Shared links keep the “Paid partnership” label.
      </Text>
    </Sheet>
  );
}
