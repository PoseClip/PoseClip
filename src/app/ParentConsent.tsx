import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Field, Press, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { NoticeCard, SectionHead } from '@/components/onboarding';
import { session } from '@/state/session';

/**
 * Ask a parent (design/ParentConsent.dc.html).
 * 16–17s enter a parent or guardian's contact and send a request; then wait, resend, change contact,
 * read what happens if consent can't be confirmed, or preview the parent's screen.
 */
const CAN_DO = ['See and change your privacy settings', 'Set a daily time limit and quiet hours', 'Approve purchases before they go through', 'Turn your account off at any time'];

export default function ParentConsentScreen() {
  const router = useRouter();
  const [step, setStep] = useState<'ask' | 'sent'>('ask');
  const [contact, setContact] = useState('dana.williams@example.com');
  const [resent, setResent] = useState(false);

  const send = () => {
    session.set({ parentConsent: 'pending', ageBand: '16-17' });
    setResent(false);
    setStep('sent');
  };

  return (
    <Screen>
      <ScreenScroll form>
        <Rise>
          <Header center="wordmarkText" backHref="/SignUp" backLabel="Back to sign up" />
          <ScreenTitle title="Ask a parent" right={<Label color={color.sub}>Under 18</Label>} />
          {step === 'ask' ? (
            <View>
              <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 12, marginHorizontal: 16 }}>
                You’re 16 or 17, so a parent or legal guardian needs to approve your account before you can use POSECLIP. Some states require this by law, and we ask everywhere.
              </Text>
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <Field label="Parent or guardian’s email or phone" value={contact} onChangeText={setContact} placeholder="parent@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} returnKeyType="send" onSubmitEditing={send} />
              </View>
              <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
                <SectionHead style={{ marginBottom: 10 }}>What they’ll be able to do</SectionHead>
                <View accessibilityRole="list" style={{ gap: 8 }}>
                  {CAN_DO.map((line) => (
                    <View key={line} style={{ flexDirection: 'row', gap: 10 }}>
                      <View style={{ marginTop: 2 }}>
                        <Icon name="check" size={16} strokeWidth={1.6} />
                      </View>
                      <Text size={14} lineHeight={1.45} style={{ flex: 1 }}>
                        {line}
                      </Text>
                    </View>
                  ))}
                </View>
                <Text size={13} lineHeight={1.5} color={color.body} style={{ marginTop: 12 }}>
                  Your messages stay private unless the law where you live requires otherwise.
                </Text>
              </View>
              <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
                <Button title="Send request" onPress={send} style={{ height: 54, borderRadius: 27 }} />
              </View>
              <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 12, marginHorizontal: 16 }}>
                We use their details only for this approval. If they verify with a card or ID, we delete that check once it’s done.
              </Text>
            </View>
          ) : (
            <View>
              <NoticeCard
                style={{ marginTop: 24, marginHorizontal: 16 }}
                label="Waiting for approval"
                body={`We sent a link to ${contact}. Your account opens as soon as they approve.`}
                note="The link expires in 7 days. Until then you can’t post, message, shop or follow anyone."
              />
              <View style={{ paddingTop: 16, paddingHorizontal: 16, gap: 8 }}>
                <Button title={resent ? 'Sent again' : 'Send again'} variant="outline" onPress={() => setResent(true)} style={{ height: 54, borderRadius: 27 }} />
                <Button title="Use a different contact" variant="outline" onPress={() => setStep('ask')} style={{ height: 54, borderRadius: 27 }} />
                <Press accessibilityRole="link" onPress={() => router.push('/ConsentAppeal')} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
                  <Text size={13} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                    If consent can’t be confirmed
                  </Text>
                </Press>
                <Press accessibilityRole="link" onPress={() => router.push('/ParentApprove')} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
                  <Text size={13} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                    Preview what your parent sees
                  </Text>
                </Press>
              </View>
            </View>
          )}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
