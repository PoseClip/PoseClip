import React from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { LinkRow } from '@/components/settings';
import { LegalDocument, LegalTitle, GUIDELINES_SECTIONS, GUIDELINES_INTRO, GUIDELINES_CLOSING } from '@/components/help';

/**
 * Community guidelines (design/CommunityGuidelines.dc.html).
 * Twelve numbered rules and "When rules are broken": See your account status → /AccountStatus,
 * How to report something → /Report. Back goes to Help. No search params.
 * Text comes from src/components/help/legal/guidelines.ts.
 */
export default function CommunityGuidelinesScreen() {
  return (
    <Screen>
      <Header backHref="/Help" />
      <ScreenScroll>
        <Rise>
          <LegalTitle title="Community guidelines" />
          <Text size={15} lineHeight={1.55} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 4 }}>
            {GUIDELINES_INTRO}
          </Text>
          <LegalDocument sections={GUIDELINES_SECTIONS} />
          <View style={{ paddingTop: 16, paddingHorizontal: 16, paddingBottom: 28, gap: 10 }}>
            <Text size={17} weight={500} accessibilityRole="header" style={{ marginBottom: 6 }}>
              {GUIDELINES_CLOSING.title}
            </Text>
            <Text size={14} lineHeight={1.55} color={color.body}>
              {GUIDELINES_CLOSING.body}
            </Text>
            <Button title="See your account status" variant="outline" href="/AccountStatus" />
            <LinkRow title="How to report something" href="/Report" />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
