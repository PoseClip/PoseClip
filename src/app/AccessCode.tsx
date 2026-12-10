import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Field, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { INVITE_CODE_DAYS, INVITE_CODE_SEATS } from '@/lib/rules/account';
import { accessGreen, classifyCode, MASKED_EMAIL, monoFamily, normalizeCode } from '@/components/access';

/**
 * Access 3 · Enter your code (design/AccessCode.dc.html).
 * Waitlist codes (PC-XXXX-XX) continue to SetPassword; referral codes (PC-R-XXXX)
 * continue to SignUp. "PC-R-FULL" previews a code at its 5-person limit.
 * No design props.
 */
export default function AccessCodeScreen() {
  const router = useRouter();
  const [raw, setRaw] = useState('');
  const code = normalizeCode(raw);
  const kind = classifyCode(code);
  const valid = kind === 'waitlist' || kind === 'referral';

  const msg =
    kind === 'waitlist'
      ? `Waitlist code for ${MASKED_EMAIL} · your account is ready to finish.`
      : kind === 'referral'
        ? 'Referral code from @noor.wears · you skip the waiting list.'
        : kind === 'full'
          ? `This code has reached its limit of ${INVITE_CODE_SEATS} people. Ask whoever invited you, or join the waiting list.`
          : kind === 'bad'
            ? 'That code doesn’t look right. Check the email and try again.'
            : 'Try PC-4K7Q-92 (waitlist) or PC-R-8F2K (referral).';
  const msgColor = valid ? accessGreen : kind === 'bad' || kind === 'full' ? color.oxblood : color.sub;

  const next = () => {
    if (kind === 'waitlist') router.push('/SetPassword');
    else if (kind === 'referral') router.push('/SignUp');
  };

  return (
    <Screen>
      <ScreenScroll form>
        <Rise>
          <Header backHref="/AccessEmail" center="wordmarkText" />
          <ScreenTitle title="Enter your code" right={<Label color={color.sub}>Access</Label>} />
          <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
            {`Enter the code from your email. Waitlist and referral codes both work here, once each. Each member’s code covers ${INVITE_CODE_SEATS} people in total, including them.`}
          </Text>
          <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
            <Field
              label="Access or referral code"
              value={code}
              onChangeText={setRaw}
              placeholder="PC-XXXX-XX"
              autoCapitalize="characters"
              autoCorrect={false}
              autoComplete="one-time-code"
              textContentType="oneTimeCode"
              returnKeyType="go"
              onSubmitEditing={next}
              style={{ fontFamily: monoFamily, fontSize: 20, letterSpacing: 2 }}
            />
            <Text size={13} lineHeight={1.45} color={msgColor} style={{ marginTop: 8 }} accessibilityRole="text" accessibilityLiveRegion="polite">
              {msg}
            </Text>
          </View>
          <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
            <Button title="Continue" onPress={next} disabled={!valid} style={{ height: 54, borderRadius: 27 }} />
          </View>
          <Press accessibilityRole="link" accessibilityLabel="Lost your code? Get a new one" onPress={() => router.push('/Help')} style={{ marginTop: 12, marginHorizontal: 16, minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text size={12} lineHeight={1.5} color={color.sub}>
              {`Codes expire after ${INVITE_CODE_DAYS} days. Lost yours? `}
              <Text size={12} lineHeight={1.5} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                Get a new one
              </Text>
              .
            </Text>
          </Press>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
