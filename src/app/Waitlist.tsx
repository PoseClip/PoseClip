import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Press, Toast } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { INVITES_PER_USER } from '@/lib/rules/account';
import { NoteCard, InviteSlots, useInviteSlots, accessGreen, MASKED_EMAIL } from '@/components/access';

/**
 * Access 1 · Waitlist (design/Waitlist.dc.html).
 * After verification the account is saved and, at capacity, placed on the waiting list.
 * When the spot opens the member can invite 4 people.
 *
 * Design props (search params, with the design's defaults):
 *   capacity   'full' | 'open'                                           default 'full'
 *   proReview  'none' | 'Creator' | 'Designer' | 'Brand' | 'Manufacturer' | 'Business'   default 'none'
 *   proStatus  'In review' | 'Approved'                                  default 'In review'
 * e.g. /Waitlist?capacity=open  ·  /Waitlist?proReview=Brand&proStatus=Approved
 */
export default function WaitlistScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ capacity?: string; proReview?: string; proStatus?: string }>();
  const open = (params.capacity ?? 'full') === 'open';
  const proReview = params.proReview ?? 'none';
  const proOn = proReview !== 'none';
  const proApproved = (params.proStatus ?? 'In review') === 'Approved';

  const slots = useInviteSlots(open);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <Screen>
      <ScreenScroll form>
        <Rise>
          <Header leading="none" center="wordmarkText" />
          <ScreenTitle
            title={open ? 'You’re in' : 'You’re on the list'}
            style={{ paddingTop: 12 }}
            right={<Label color={color.oxblood}>{open ? 'Welcome' : 'Waitlist'}</Label>}
          />

          {!open ? (
            <NoteCard eyebrow="Verification complete · account saved">
              <Text size={16} lineHeight={1.45}>
                We’ve reached maximum capacity, so you’re being placed on a waiting list. We’ll email you at{' '}
                <Text size={16} weight={500}>
                  {MASKED_EMAIL}
                </Text>{' '}
                as soon as your spot opens.
              </Text>
            </NoteCard>
          ) : (
            <NoteCard eyebrow="Your spot is open" eyebrowColor={accessGreen}>
              {`Welcome in. You can now send a referral to ${INVITES_PER_USER} people. Each one skips the waiting list.`}
            </NoteCard>
          )}

          {!open && proOn ? (
            <NoteCard variant="outline" eyebrow={`${proReview} verification · ${proApproved ? 'approved' : 'in review'}`} eyebrowColor={proApproved ? accessGreen : color.sub}>
              {proApproved
                ? `You’re verified. Your badge and ${proReview.toLowerCase()} tools turn on as soon as your spot opens.`
                : 'Review keeps going while you wait. We’ll email you if we need anything else, and your badge turns on once you’re in and approved.'}
            </NoteCard>
          ) : null}

          {!open ? (
            <View style={{ paddingTop: 10, paddingHorizontal: 16 }}>
              <Press accessibilityRole="link" onPress={() => router.push('/AccessEmail')} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
                <Text size={13} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                  Preview: the email when your spot opens
                </Text>
              </Press>
            </View>
          ) : null}
          {!open ? (
            <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
              You don’t need to do anything else. Your profile, fit details and settings are saved for when you’re in.
            </Text>
          ) : null}

          <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
            <Label weight={500} color={color.sub} style={{ marginBottom: 6 }} accessibilityRole="header">
              {`Invite ${INVITES_PER_USER} people · ${open ? `${slots.left} left` : 'unlocks when capacity opens'}`}
            </Label>
            <InviteSlots open={open} slots={slots} onSend={() => setToast('Invite sent')} />
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10 }}>
              {open ? 'Enter an email or phone number. Invites can’t be moved once sent.' : 'Invites unlock as soon as your spot opens. We’ll remind you by email.'}
            </Text>
          </View>

          <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
            {open ? (
              <Button title="Go to my feed" href="/CoachFeed" replace style={{ height: 54, borderRadius: 27 }} />
            ) : (
              <Button title="Close" variant="outline" href="/Welcome" replace style={{ height: 54, borderRadius: 27 }} />
            )}
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 12, marginHorizontal: 16 }}>
            We only email people you invite once, with your name and a link. We don’t keep their address if they don’t join.
          </Text>
        </Rise>
      </ScreenScroll>
      {toast ? <Toast message={toast} bottom={Math.max(insets.bottom, 34) + 12} /> : null}
    </Screen>
  );
}
