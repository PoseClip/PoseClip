import React, { useRef, useState } from 'react';
import { ScrollView, ScrollViewInstance, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Header, Button, BottomBar } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { LegalDocument, ContentsNav, LegalLinkRow, useLegalAnchors, mailTo, TERMS_SECTIONS, TERMS_UPDATED, TERMS_INTRO, TERMS_FOOTER, TERMS_FULL_TEXT_PLACEHOLDER } from '@/components/help';

/**
 * Terms & conditions (design/Terms.dc.html).
 * Contents list that jumps to each numbered section; every section shows "In short"
 * and unfolds the full legal text (counsel placeholder until supplied); footer with the
 * company line, legal/copyright mail rows and links to Community guidelines and Privacy policy.
 * Bottom bar: Close → /Help, I agree → /Interests. Back goes to Help. No search params.
 * Text comes from src/components/help/legal/terms.ts.
 */
const BAR_HEIGHT = 106;

export default function TermsScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const anchors = useLegalAnchors(scrollRef);
  const [open, setOpen] = useState<string[]>([]);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  return (
    <Screen>
      <Header
        backHref="/Help"
        backLabel="Back to help"
        center={null}
        sidePadding={4}
        right={
          <Label letterSpacing={1.5} color={color.sub} style={{ marginRight: 12 }}>
            {TERMS_UPDATED}
          </Label>
        }
      />
      {/* A plain ScrollView (not ScreenScroll) so the Contents list can hold its ref and scroll to a section. */}
      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} contentInsetAdjustmentBehavior="never" contentContainerStyle={{ paddingBottom: BAR_HEIGHT + 12 }}>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: color.ink }}>
            <Display size={36} accessibilityRole="header">
              Terms &{'\n'}conditions
            </Display>
            <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 10 }}>
              {TERMS_INTRO}
            </Text>
          </View>

          <ContentsNav sections={TERMS_SECTIONS} onPick={anchors.scrollTo} />

          <LegalDocument variant="terms" sections={TERMS_SECTIONS} anchors={anchors} openIds={open} onToggle={toggle} fullTextFor={(s) => TERMS_FULL_TEXT_PLACEHOLDER(s.title)} />

          <Text size={13} lineHeight={1.6} color={color.body} style={{ paddingTop: 16, paddingHorizontal: 16, paddingBottom: 12 }}>
            {TERMS_FOOTER}
          </Text>
          <View style={{ marginHorizontal: 16, marginBottom: 24, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <LegalLinkRow title="Legal notices" value="legal@poseclip.com" onPress={() => mailTo('legal@poseclip.com')} />
            <LegalLinkRow title="Copyright notices (DMCA agent)" value="copyright@poseclip.com" onPress={() => mailTo('copyright@poseclip.com')} />
            <LegalLinkRow title="Community guidelines" chevron onPress={() => router.push('/CommunityGuidelines')} />
            <LegalLinkRow title="Privacy policy" chevron onPress={() => router.push('/PrivacyPolicy')} />
          </View>
        </Rise>
      </ScrollView>

      <BottomBar style={{ paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Button title="Close" variant="outline" style={{ height: 50, borderRadius: 25 }} onPress={() => router.navigate('/Help')} />
          </View>
          <View style={{ flex: 2 }}>
            <Button title="I agree" style={{ height: 50, borderRadius: 25 }} haptic="light" href="/Interests" />
          </View>
        </View>
      </BottomBar>
    </Screen>
  );
}
