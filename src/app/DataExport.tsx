import React, { useState } from 'react';
import { Linking, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Row, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SwitchRow, Note } from '@/components/settings';

/**
 * Settings · download your data (design/DataExport.dc.html).
 * What the archive holds, an "Include angle clips" switch, "Request my data" in the bottom bar;
 * once requested, a green status box and a disabled "Requested · arrives by Dec 4" pill.
 * No search params.
 */
const PARTS: [string, string][] = [
  ['Profile', 'Name, bio, settings, who you follow'],
  ['Looks', 'Every look, its tags and captions'],
  ['Comments and messages', 'What you wrote, with dates'],
  ['Lookbooks and saves', 'Including private ones'],
  ['Orders and receipts', 'Purchases, returns, addresses'],
  ['Creator credit', 'What you earned and cashed out'],
];
const BAR_H = 112;

export default function DataExportScreen() {
  const insets = useSafeAreaInsets();
  const [clips, setClips] = useState(true);
  const [asked, setAsked] = useState(false);

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll bottomBar={BAR_H + Math.max(insets.bottom, 34) - 34}>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Label color={color.sub}>Settings</Label>
            <Display size={32} style={{ marginTop: 4 }} accessibilityRole="header">
              Download your data
            </Display>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
              A copy of everything you’ve made and shared on POSECLIP.
            </Text>
          </View>
          <View accessibilityRole="list" style={{ marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            {PARTS.map(([t, b]) => (
              <Row key={t} title={t} detail={b} />
            ))}
          </View>
          <View style={{ paddingTop: 8, paddingHorizontal: 16 }}>
            <SwitchRow title="Include angle clips" detail="Your six-angle videos, about 2.4 GB" value={clips} onValueChange={setClips} minHeight={56} last />
          </View>
          {asked ? (
            <Note live background="#EAF4EE" textColor="#1F5A38" size={14} radius={16} padding={16} style={{ marginTop: 12, marginHorizontal: 16, paddingVertical: 14 }}>
              Requested today. We’ll email a download link to noor@studio.co within 48 hours. The link works for 7 days, and we’ll ask for Face ID before the download starts.
            </Note>
          ) : null}
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 16, marginHorizontal: 16, marginBottom: 8 }}>
            Files come as a .zip with your looks as JSON plus photos and clips.
          </Text>
          <View accessibilityLabel="More about your data" style={{ marginHorizontal: 16, marginBottom: 16, borderTopWidth: 1, borderTopColor: color.line }}>
            <Row title="Questions? privacy@poseclip.com" minHeight={48} onPress={() => void Linking.openURL('mailto:privacy@poseclip.com').catch(() => undefined)} />
            <Row title="Privacy policy" minHeight={48} href="/PrivacyPolicy" />
            <Row title="Want to leave instead? Delete your account" minHeight={48} href="/DeleteAccount" destructive />
          </View>
        </Rise>
      </ScreenScroll>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: BAR_H + Math.max(insets.bottom, 34) - 34, backgroundColor: color.paper, borderTopWidth: 1, borderTopColor: color.line, paddingTop: 12, paddingHorizontal: 16 }}>
        {!asked ? (
          <Button title="Request my data" onPress={() => setAsked(true)} style={{ height: 54, borderRadius: 27 }} />
        ) : (
          <View accessible accessibilityLabel="Requested · arrives by Dec 4" style={{ height: 52, borderRadius: 26, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
            <Label letterSpacing={2}>Requested · arrives by Dec 4</Label>
          </View>
        )}
      </View>
    </Screen>
  );
}
