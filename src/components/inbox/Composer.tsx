import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { Press, Icon } from '@/ui';
import { Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';

export interface ComposerProps {
  /** Who the message goes to; becomes the placeholder "Message Lune Atelier". */
  to: string;
  onSend: (text: string) => void;
  onShareLook?: () => void;
  /** When set, the composer is replaced by this notice (the thread is locked by the messaging rule). */
  lockedCopy?: string;
}

/**
 * The thread composer (design/Chat `form`): a 44 pt "Share a look" ring, the
 * rounded message field and the 44 pt send disc that fills ink once there is text.
 * Sits above the keyboard (the screen wraps it in KeyboardAvoidingView) and
 * clears the home indicator by max(inset, 34) while the keyboard is closed.
 */
export function Composer({ to, onSend, onShareLook, lockedCopy }: ComposerProps) {
  const insets = useSafeAreaInsets();
  const keyboardUp = useKeyboardState((s) => s.isVisible);
  const [draft, setDraft] = useState('');
  const ok = draft.trim().length > 0;
  const send = () => {
    if (!ok) return;
    onSend(draft.trim());
    setDraft('');
  };
  const pb = keyboardUp ? 8 : Math.max(insets.bottom, 34);

  if (lockedCopy) {
    return (
      <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 12, paddingHorizontal: 16, paddingBottom: pb, borderTopWidth: 1, borderTopColor: color.line }}>
        <Icon name="lock" size={18} color={color.sub} />
        <Text size={13} lineHeight={1.45} color={color.sub} style={{ flex: 1 }}>
          {lockedCopy}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 8, paddingHorizontal: 12, paddingBottom: pb, borderTopWidth: 1, borderTopColor: color.line }}>
      <Press accessibilityLabel="Share a look" onPress={onShareLook} style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: color.lineStrong, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="plus" size={18} strokeWidth={1.5} />
      </Press>
      <View style={{ flex: 1, height: 44, borderRadius: 22, backgroundColor: color.field, justifyContent: 'center', paddingHorizontal: 14 }}>
        <TextInput
          accessibilityLabel="Message"
          value={draft}
          onChangeText={setDraft}
          placeholder={`Message ${to}`}
          placeholderTextColor={color.placeholder}
          selectionColor={color.oxblood}
          returnKeyType="send"
          onSubmitEditing={send}
          submitBehavior="submit"
          style={{ height: 44, padding: 0, fontFamily: font.regular, fontSize: 15, color: color.ink }}
        />
      </View>
      <Press accessibilityLabel="Send" accessibilityState={{ disabled: !ok }} onPress={send} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: ok ? color.ink : '#EDEDEA', alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={18} height={18} viewBox="0 0 24 24">
          <Path d="M4 12l16-8-6 16-3-6z" fill="none" stroke={ok ? color.paper : color.placeholder} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </Press>
    </View>
  );
}
