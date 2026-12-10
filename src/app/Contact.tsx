import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Header, Chip, ChipRow, Button, BottomBar, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { TextArea, AttachButton, MailRow, InlineLink, COMPANY, callPhone } from '@/components/help';

/**
 * Contact us (design/Contact.dc.html).
 * Topic chips (An order · Returns · My account · Tagging · Selling · Safety); an order
 * picker shows for An order / Returns; message box; screenshot attachment through the
 * phone's photo picker; the team e-mail list (mailto), phone (tel) and company address;
 * Send message → "Sent ✓". Back goes to Help. No search params.
 */
const TOPICS = ['An order', 'Returns', 'My account', 'Tagging', 'Selling', 'Safety'];
const TEAMS: { title: string; address: string }[] = [
  { title: 'Orders, returns and your account', address: 'support@poseclip.com' },
  { title: 'Selling and creator payouts', address: 'sellers@poseclip.com' },
  { title: 'Seller Hub Pro billing', address: 'billing@poseclip.com' },
  { title: 'Creator tax forms', address: 'tax@poseclip.com' },
  { title: 'Safety and Take It Down', address: 'safety@poseclip.com' },
  { title: 'Privacy and your data', address: 'privacy@poseclip.com' },
  { title: 'Report a security issue', address: 'security@poseclip.com' },
  { title: 'Legal notices', address: 'legal@poseclip.com' },
  { title: 'Copyright (DMCA)', address: 'copyright@poseclip.com' },
  { title: 'Brands, partnerships and advertising', address: 'business@poseclip.com' },
  { title: 'Press', address: 'press@poseclip.com' },
  { title: 'Anything else', address: 'hello@poseclip.com' },
];
const BAR_HEIGHT = 118;

export default function ContactScreen() {
  const router = useRouter();
  const [topic, setTopic] = useState('An order');
  const [message, setMessage] = useState('');
  const [attached, setAttached] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const isOrder = topic === 'An order' || topic === 'Returns';

  const attach = async () => {
    if (attached) {
      setAttached(null);
      return;
    }
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
      if (!res.canceled && res.assets[0]) setAttached(res.assets[0].fileName ?? 'screenshot.png');
    } catch {
      setAttached('screenshot.png');
    }
  };

  return (
    <Screen>
      <Header backHref="/Help" backLabel="Back to help" center={null} />
      <ScreenScroll form bottomBar={BAR_HEIGHT}>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16 }}>
            <Display size={36} accessibilityRole="header">
              Contact us
            </Display>
            <Text size={14} color={color.body} style={{ marginTop: 6 }}>
              A real person on the POSECLIP team will reply in your inbox.
            </Text>
          </View>

          <View style={{ marginTop: 20, marginHorizontal: 16 }}>
            <Label letterSpacing={1.5}>What’s it about?</Label>
            <ChipRow accessibilityLabel="What’s it about?" style={{ marginTop: 10 }}>
              {TOPICS.map((t) => (
                <Chip key={t} label={t} selected={topic === t} onPress={() => setTopic(t)} />
              ))}
            </ChipRow>
          </View>

          {isOrder ? (
            <View accessibilityLabel="Pick an order" style={{ marginTop: 20, marginHorizontal: 16 }}>
              <Label letterSpacing={1.5}>Which order?</Label>
              <Press accessibilityLabel="PC-48213 · Blazer + trouser. Maison Verre · In transit. Change" pressScale={1} onPress={() => router.push('/Orders')} style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderWidth: 1, borderColor: color.ink, borderRadius: 12 }}>
                <View style={{ width: 48, height: 48, backgroundColor: color.field, alignItems: 'center', justifyContent: 'center' }}>
                  <Svg width={36} height={28} viewBox="0 0 64 48">
                    <Path d="M22 8 L32 13 L42 8 L54 16 L50 40 L43 38 L43 44 L21 44 L21 38 L14 40 L10 16 Z" fill="none" stroke={color.ink} strokeWidth={1.4} />
                  </Svg>
                </View>
                <View style={{ flex: 1 }}>
                  <Text size={14}>PC-48213 · Blazer + trouser</Text>
                  <Text size={12} color={color.sub}>
                    Maison Verre · In transit
                  </Text>
                </View>
                <Text size={11} color={color.sub}>
                  Change
                </Text>
              </Press>
            </View>
          ) : null}

          <View style={{ marginTop: 20, marginHorizontal: 16, gap: 12 }}>
            <TextArea label="Tell us more" placeholder="What happened, and what would make it right?" value={message} onChangeText={setMessage} />
            <AttachButton label={attached ? `${attached} attached ✓` : 'Attach a screenshot'} attached={!!attached} onPress={attach} />
          </View>

          <View accessibilityLabel="Email us directly" style={{ marginTop: 22, marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            <Label letterSpacing={1.5} color={color.sub} style={{ paddingTop: 10, paddingBottom: 4 }}>
              Or email the right team
            </Label>
            {TEAMS.map((t) => (
              <MailRow key={t.address} title={t.title} address={t.address} />
            ))}
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 12 }}>
              Phone: <InlineLink size={12} color={color.sub} onPress={() => callPhone()}>{COMPANY.phoneDisplay}</InlineLink> · {COMPANY.name}, {COMPANY.parent}, {COMPANY.street}, {COMPANY.city}. Receipts come from receipts@poseclip.com and account messages from notifications@poseclip.com. Those addresses can’t receive replies, so write to support instead.
            </Text>
          </View>

          <View style={{ marginTop: 24, marginBottom: 12, marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            {[
              { title: 'Check the FAQ first', href: '/FAQ' as const },
              { title: 'Report or block an account', href: '/Block' as const },
            ].map((l) => (
              <Press key={l.title} accessibilityRole="link" accessibilityLabel={l.title} pressScale={1} onPress={() => router.push(l.href)} style={{ minHeight: 52, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Text size={15}>{l.title}</Text>
                <Text size={15} accessible={false}>
                  ›
                </Text>
              </Press>
            ))}
          </View>
        </Rise>
      </ScreenScroll>

      <BottomBar style={{ paddingHorizontal: 16, gap: 6 }}>
        <Button title={sent ? 'Sent ✓' : 'Send message'} variant={sent ? 'outline' : 'filled'} size="l" style={{ height: 50, borderRadius: 25 }} haptic={!sent ? 'light' : undefined} onPress={() => setSent((v) => !v)} />
        <Text size={11} color={color.sub} align="center" accessibilityLiveRegion="polite">
          {sent ? 'We’ll reply in your inbox, usually within a day.' : 'Replies arrive in your POSECLIP inbox.'}
        </Text>
      </BottomBar>
    </Screen>
  );
}
