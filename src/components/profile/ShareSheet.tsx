import React, { useState } from 'react';
import { Share, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { Sheet, Press, Icon, Button } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface ShareSheetProps {
  visible: boolean;
  onClose: () => void;
  /** "Share lookbook" or "Share profile". */
  title: string;
  /** The link being shared, e.g. https://poseclip.com/@noor.wears */
  url: string;
  /** Text that goes with the link in the phone's share sheet. */
  message: string;
}

const TARGETS: { label: string; mono: string; msg: string }[] = [
  { label: 'Copy link', mono: '⧉', msg: 'Link copied' },
  { label: 'Messages', mono: 'Msg', msg: 'Opening Messages…' },
  { label: 'Instagram', mono: 'IG', msg: 'Opening Instagram Stories…' },
  { label: 'TikTok', mono: 'TT', msg: 'Opening TikTok…' },
  { label: 'More', mono: '•••', msg: 'Opening the iPhone share sheet…' },
];

/**
 * The share dialog from Profile/PersonProfile/Designer: five targets, "Send in
 * a POSECLIP message" and the commission note. Copy link uses the clipboard;
 * every other target hands the link to the phone's own share sheet (Share.share).
 */
export function ShareSheet({ visible, onClose, title, url, message }: ShareSheetProps) {
  const router = useRouter();
  const [msg, setMsg] = useState('');
  const close = () => {
    setMsg('');
    onClose();
  };
  const pick = async (t: (typeof TARGETS)[number]) => {
    setMsg(t.msg);
    if (t.label === 'Copy link') {
      await Clipboard.setStringAsync(url).catch(() => undefined);
      return;
    }
    try {
      await Share.share({ message, url, title });
    } catch {
      // the user dismissed the system sheet
    }
  };
  return (
    <Sheet visible={visible} onClose={close} title={title} handle={false} style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 18 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Label letterSpacing={1.5} color={color.sub}>
          {title}
        </Label>
        <Press accessibilityLabel="Close" onPress={close} style={{ width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={18} strokeWidth={1.6} />
        </Press>
      </View>
      <View style={{ marginTop: 8, flexDirection: 'row', gap: 6 }}>
        {TARGETS.map((t) => (
          <Press key={t.label} accessibilityLabel={t.label} onPress={() => void pick(t)} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
            <View accessible={false} style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={13} weight={500}>
                {t.mono}
              </Text>
            </View>
            <Text size={11}>{t.label}</Text>
          </Press>
        ))}
      </View>
      <Button
        title="Send in a POSECLIP message"
        variant="outline"
        onPress={() => {
          close();
          router.push('/NewMessage');
        }}
        style={{ marginTop: 16, height: 48, borderRadius: 24 }}
      />
      <Text size={13} color={color.success} align="center" accessibilityLiveRegion="polite" style={{ marginTop: 10, minHeight: 18 }}>
        {msg}
      </Text>
      <Text size={11} color={color.sub} align="center" lineHeight={1.45} style={{ marginTop: 2 }}>
        Shared links keep the “Earns commission” label on looks with paid tags.
      </Text>
    </Sheet>
  );
}
