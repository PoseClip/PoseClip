import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { LinkRow } from '@/components/settings';
import { LegalDocument, LegalTitle, InlineLink, mailTo, PRIVACY_SECTIONS, PRIVACY_UPDATED, PRIVACY_INTRO, PRIVACY_EMAIL } from '@/components/help';

/**
 * Privacy policy (design/PrivacyPolicy.dc.html).
 * Seven plain-language sections, then "Your data": Download your data → "Request sent"
 * with the e-mail notice (link to /DataExport), Delete account and data → /DeleteAccount,
 * and privacy@poseclip.com. Back goes to Settings. No search params.
 * Text comes from src/components/help/legal/privacy.ts; the e-mail shown is the session's.
 */
export default function PrivacyPolicyScreen() {
  const router = useRouter();
  const [requested, setRequested] = useState(false);
  const email = 'noor@studio.co';

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll>
        <Rise>
          <LegalTitle title="Privacy policy" meta={PRIVACY_UPDATED} />
          <Text size={15} lineHeight={1.55} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 4 }}>
            {PRIVACY_INTRO}
          </Text>
          <LegalDocument sections={PRIVACY_SECTIONS} />
          <View style={{ paddingTop: 16, paddingHorizontal: 16, paddingBottom: 28, gap: 10 }}>
            <Text size={17} weight={500} accessibilityRole="header" style={{ marginBottom: 6 }}>
              Your data
            </Text>
            <Button title={requested ? 'Request sent' : 'Download your data'} style={{ height: 54, borderRadius: 27 }} haptic={!requested ? 'light' : undefined} onPress={() => setRequested(true)} />
            {requested ? (
              <Text size={14} lineHeight={1.55} color={color.body} align="center" accessibilityLiveRegion="polite">
                We’ll email a download link to {email} within 48 hours. <InlineLink size={14} color={color.body} onPress={() => router.push('/DataExport')}>Request it in Settings</InlineLink>.
              </Text>
            ) : null}
            <LinkRow title="Delete account and data" href="/DeleteAccount" destructive />
            <Text size={12} color={color.sub} align="center">
              Questions: <InlineLink size={12} color={color.sub} onPress={() => mailTo(PRIVACY_EMAIL)}>{PRIVACY_EMAIL}</InlineLink>
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
