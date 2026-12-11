import React, { useEffect, useState } from 'react';
import { Text as RNText, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { Screen, ScreenScroll, Button, Press, Avatar, Toast } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { INVITE_CODE_DAYS } from '@/lib/rules/account';
import { MASKED_EMAIL, monoFamily } from '@/components/access';

/**
 * Access 2 · Access email (design/AccessEmail.dc.html).
 * A preview of the email POSECLIP sends, drawn inside the phone's Mail app
 * (system font, #F2F2F7 background). The code card copies the code when tapped.
 *
 * Design props (search params, with the design's defaults):
 *   via  'waitlist' | 'referral'   default 'waitlist'   e.g. /AccessEmail?via=referral
 */
const MAIL_BG = '#F2F2F7';
const MAIL_BLUE = '#007AFF';
const MAIL_GRAY = '#8E8E93';

export default function AccessEmailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ via?: string }>();
  const referral = (params.via ?? 'waitlist') === 'referral';

  const mail = referral
    ? { to: 'sam.l@example.com', subject: 'Noor invited you to POSECLIP', lede: '@noor.wears saved you a spot. Use this code to skip the waiting list and create your account.', codeLabel: 'Your referral code', code: 'PC-R-8F2K' }
    : { to: MASKED_EMAIL, subject: 'Your spot is open', lede: 'Good news: capacity opened up. Enter this code in the app to finish setting up and get in.', codeLabel: 'Your access code', code: 'PC-4K7Q-92' };

  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);
  const copy = async () => {
    await Clipboard.setStringAsync(mail.code);
    setToast('Code copied');
  };

  return (
    <Screen background={MAIL_BG}>
      <ScreenScroll contentContainerStyle={{ paddingTop: insets.top, paddingHorizontal: 16 }}>
        <Rise>
          <View style={{ height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Press accessibilityRole="link" accessibilityLabel="Back to inbox" onPress={() => router.navigate('/Waitlist')} style={{ minHeight: 44, justifyContent: 'center' }}>
              <RNText style={{ fontSize: 17, color: MAIL_BLUE }} maxFontSizeMultiplier={1.6}>
                ‹ Inbox
              </RNText>
            </Press>
            <RNText style={{ fontSize: 13, color: MAIL_GRAY }} maxFontSizeMultiplier={1.6}>
              Mail
            </RNText>
          </View>

          <View style={{ marginTop: 8, padding: 18, borderRadius: 14, backgroundColor: color.paper }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Avatar initials="PC" size={40} bg={color.ink} fg={color.paper} />
              <View style={{ flex: 1 }}>
                <RNText style={{ fontSize: 15, fontWeight: '600', color: color.ink }} maxFontSizeMultiplier={1.6}>
                  POSECLIP
                </RNText>
                <RNText style={{ fontSize: 13, color: MAIL_GRAY }} maxFontSizeMultiplier={1.6}>
                  {`no-reply@poseclip.com · to ${mail.to}`}
                </RNText>
              </View>
            </View>
            <Text size={28} weight={300} lineHeight={1.15} style={{ marginTop: 16 }} accessibilityRole="header">
              {mail.subject}
            </Text>
            <RNText style={{ marginTop: 10, fontSize: 15, lineHeight: 22.5, color: color.body }} maxFontSizeMultiplier={1.6}>
              {mail.lede}
            </RNText>

            <Press
              accessibilityLabel={`${mail.codeLabel} ${mail.code}`}
              accessibilityHint="Copies the code to the clipboard"
              pressScale={0.99}
              onPress={() => void copy()}
              style={{ marginTop: 16, padding: 16, borderWidth: 1, borderColor: color.ink, alignItems: 'center', gap: 6 }}
            >
              <Label color={color.sub}>{mail.codeLabel}</Label>
              <Text size={26} letterSpacing={3} style={{ fontFamily: monoFamily }}>
                {mail.code}
              </Text>
              <Text size={12} color={color.sub}>
                {`Works once · expires in ${INVITE_CODE_DAYS} days`}
              </Text>
            </Press>

            <Button title="Enter my code" href="/AccessCode" style={{ height: 54, borderRadius: 27, marginTop: 16 }} />
            <RNText style={{ marginTop: 14, fontSize: 12, lineHeight: 18, color: MAIL_GRAY }} maxFontSizeMultiplier={1.6}>
              Didn’t ask for this? Ignore this email and nothing happens. POSECLIP will never ask for your password by email.
            </RNText>
          </View>
        </Rise>
      </ScreenScroll>
      {toast ? <Toast message={toast} bottom={Math.max(insets.bottom, 34) + 12} /> : null}
    </Screen>
  );
}
