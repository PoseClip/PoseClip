import React, { useEffect, useState } from 'react';
import { Share, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Toast } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { INVITES_PER_USER, INVITE_CODE_SEATS, inviteExpiresAt } from '@/lib/rules/account';
import { NoteCard, InviteSlots, useInviteSlots, accessGreen, MASKED_EMAIL, referralCode } from '@/components/access';

/**
 * Access 5 · Invites (design/Invites.dc.html).
 * After the new password: the member's code covers 5 people (them plus 4 invites);
 * each sent invite gets its own one-time referral code, shown under the row.
 * Tap a code to copy it; "Share" opens the phone's share sheet.
 *
 * Design props (search params, with the design's defaults):
 *   capacity  'full' | 'open'   default 'open'   e.g. /Invites?capacity=full
 */
export default function InvitesScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ capacity?: string }>();
  const open = (params.capacity ?? 'open') === 'open';

  const slots = useInviteSlots(open);
  const [codes, setCodes] = useState<(string | null)[]>(() => Array.from({ length: INVITES_PER_USER }, () => null));
  const [issued] = useState(() => new Date());
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const used = INVITE_CODE_SEATS - slots.left;

  const onSend = (i: number) => {
    setCodes((c) => c.map((x, j) => (j === i ? (x ?? referralCode()) : x)));
    setToast('Invite sent');
  };
  const copy = async (code: string) => {
    await Clipboard.setStringAsync(code);
    setToast(`Code ${code} copied`);
  };
  const share = (code: string) => {
    const expires = inviteExpiresAt(issued).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    void Share.share({ message: `Join me on POSECLIP. Your referral code ${code} skips the waiting list. It works once and expires ${expires}.` }).catch(() => undefined);
  };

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
              {`Welcome in. You can now send a referral to ${INVITES_PER_USER} people. Each one gets their own code and skips the waiting list.`}
            </NoteCard>
          )}
          {!open ? (
            <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
              You don’t need to do anything else. Your profile, fit details and settings are saved for when you’re in.
            </Text>
          ) : null}

          <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
            <Label weight={500} color={color.sub} style={{ marginBottom: 6 }} accessibilityRole="header">
              {`Invite ${INVITES_PER_USER} people · ${open ? `${used} of ${INVITE_CODE_SEATS} people used` : 'unlocks when capacity opens'}`}
            </Label>
            <InviteSlots open={open} slots={slots} onSend={onSend} codes={codes} onCopyCode={(c) => void copy(c)} onShareCode={share} />
            <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 10 }}>
              {open
                ? `Your code covers ${INVITE_CODE_SEATS} people in total: you plus ${INVITES_PER_USER} invites. Each invite gets its own one-time code, and none can be added once all ${INVITE_CODE_SEATS} are used. Invites can’t be moved once sent.`
                : 'Invites unlock as soon as your spot opens. We’ll remind you by email.'}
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
