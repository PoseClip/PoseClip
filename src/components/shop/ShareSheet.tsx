import React, { useState } from 'react';
import { Linking, Share, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { Button, Icon, Press, Sheet } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ShareSheetProps {
  visible: boolean;
  onClose: () => void;
  /** "Share piece", "Share look"… */
  title?: string;
  /** Link that "Copy link" puts on the clipboard and the system sheet shares. */
  url?: string;
  /** Where "Send in a POSECLIP message" goes. */
  messageHref?: Href;
}

const TARGETS: { label: string; mono: string; msg: string }[] = [
  { label: 'Copy link', mono: '⧉', msg: 'Link copied' },
  { label: 'Messages', mono: 'Msg', msg: 'Opening Messages…' },
  { label: 'Instagram', mono: 'IG', msg: 'Opening Instagram Stories…' },
  { label: 'TikTok', mono: 'TT', msg: 'Opening TikTok…' },
  { label: 'More', mono: '•••', msg: 'Opening the iPhone share sheet…' },
];

/**
 * The share sheet from the product and look pages: five targets, a POSECLIP
 * message button, a live status line and the commission note. "More" opens the
 * phone's own share sheet; Copy link uses the clipboard.
 */
export function ShareSheet({ visible, onClose, title = 'Share piece', url = 'https://poseclip.com/p/soft-shoulder-blazer', messageHref = '/NewMessage' }: ShareSheetProps) {
  const router = useRouter();
  const [msg, setMsg] = useState('');
  const pick = (t: (typeof TARGETS)[number]) => {
    setMsg(t.msg);
    if (t.label === 'Copy link') void Clipboard.setStringAsync(url).catch(() => undefined);
    else if (t.label === 'Messages') void Linking.openURL(`sms:&body=${encodeURIComponent(url)}`).catch(() => undefined);
    else if (t.label === 'Instagram') void Linking.openURL('instagram-stories://share').catch(() => undefined);
    else if (t.label === 'TikTok') void Linking.openURL('tiktok://').catch(() => undefined);
    else void Share.share({ url, message: url }).catch(() => undefined);
  };
  return (
    <Sheet
      visible={visible}
      onClose={() => {
        setMsg('');
        onClose();
      }}
      title={title}
      handle={false}
      style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 18 }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Label letterSpacing={1.5} color={color.sub} accessibilityRole="header">
          {title}
        </Label>
        <Press accessibilityLabel="Close" onPress={onClose} style={{ width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={18} color={color.ink} strokeWidth={1.6} />
        </Press>
      </View>
      <View style={{ marginTop: 8, flexDirection: 'row', gap: 6 }}>
        {TARGETS.map((t) => (
          <Press key={t.label} accessibilityLabel={t.label} onPress={() => pick(t)} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
            <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={13} weight={500} accessible={false}>
                {t.mono}
              </Text>
            </View>
            <Text size={11} accessible={false}>
              {t.label}
            </Text>
          </Press>
        ))}
      </View>
      <Button
        title="Send in a POSECLIP message"
        variant="outline"
        style={{ marginTop: 16, height: 48, borderRadius: 24 }}
        onPress={() => {
          onClose();
          router.push(messageHref);
        }}
      />
      <Text size={13} color={color.success} align="center" accessibilityLiveRegion="polite" style={{ marginTop: 10, minHeight: 18 }}>
        {msg}
      </Text>
      <Text size={11} lineHeight={1.45} color={color.sub} align="center" style={{ marginTop: 2 }}>
        Shared links keep the “Earns commission” label on looks with paid tags.
      </Text>
    </Sheet>
  );
}
