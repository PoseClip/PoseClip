import React, { useRef, useState } from 'react';
import { ScrollView, ScrollViewInstance, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { Screen, Press, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { MonoAvatar } from '@/components/social';
import { Composer, DayDivider, LookAttachment, Message, MessageBubble, PieceAttachment, QuickReplies, QUICK_REPLIES, RequestBanner, VerifiedBadge, lockedCopy, messagesFor, reachOf, threadById } from '@/components/inbox';

/**
 * Message thread (design/Chat.dc.html).
 * Header: back to Inbox, the person (→ their shop/profile), More options (→ ChatOptions sheet).
 * Today's thread with a shared look (→ Main), bubbles, a piece on hold (Add to bag → Bag),
 * quick replies and the composer, which stays above the keyboard.
 *
 * Messaging rule (lib/rules/account canMessage): an under-18 can only be messaged by
 * people they follow. When it says no, the composer is replaced by the locked notice.
 *
 * Search params:
 *   thread — a thread id from the Inbox sample: 'lune' (default, the design's thread),
 *            'ava' | 'support' | 'verre' | 'jules' (locked: under 18, doesn't follow you) |
 *            'okafor' (a request: Accept / Delete banner) | 'lune-order' | 'kobo'
 *   e.g. /Chat?thread=jules
 */
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default function ChatScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ thread?: string | string[] }>();
  const thread = threadById(first(params.thread));
  const p = thread.person;
  const isDesignThread = thread.id === 'lune';
  const reach = reachOf(p);
  const [request, setRequest] = useState(thread.folder === 'Requests' && reach !== 'locked');
  const [extra, setExtra] = useState<Message[]>([]);
  const scroll = useRef<ScrollViewInstance>(null);

  const add = (text: string) => {
    setExtra((e) => e.concat([{ id: `x${e.length + 1}`, me: true, text, meta: 'Sent · now' }]));
    setRequest(false);
  };
  const shareLook = () => add('Shared a look: Soft shoulders, one color head to toe · @noor.wears');
  const msgs = messagesFor(thread).concat(extra);

  return (
    <Screen>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View style={{ paddingTop: insets.top, paddingHorizontal: 4, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 8, borderBottomWidth: 1, borderBottomColor: color.line }}>
          <Press accessibilityLabel="Back to inbox" onPress={() => router.navigate('/Inbox')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="back" size={20} strokeWidth={1.5} />
          </Press>
          <Press accessibilityRole="link" accessibilityLabel={`${p.name}. ${p.status ?? ''}`} pressScale={0.98} onPress={() => router.push(p.profileHref === '/Designer' ? '/Designer' : '/PersonProfile')} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
            <MonoAvatar mono={p.mono} size={38} fontSize={12} bg={p.bg} fg={p.fg} />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Text size={15} weight={500} numberOfLines={1}>
                  {p.name}
                </Text>
                {p.verified ? <VerifiedBadge variant="seal" /> : null}
              </View>
              {p.status ? (
                <Text size={11} color={color.sub} numberOfLines={1}>
                  {p.status}
                </Text>
              ) : null}
            </View>
          </Press>
          <Press accessibilityLabel="More options" onPress={() => router.push({ pathname: '/ChatOptions', params: { thread: thread.id } })} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="more" size={20} />
          </Press>
        </View>

        <ScrollView
          ref={scroll}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingTop: 14, paddingHorizontal: 14, paddingBottom: 8, gap: 8 }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => {
            // The thread opens at the top (Today, the shared look); only a new message scrolls to the end.
            if (extra.length > 0) scroll.current?.scrollToEnd({ animated: true });
          }}
        >
          <Rise style={{ gap: 8 }}>
            {request ? <RequestBanner name={p.name} onAccept={() => setRequest(false)} onDelete={() => router.navigate('/Inbox')} /> : null}
            <DayDivider>Today</DayDivider>
            {isDesignThread ? <LookAttachment title="Cream Tailoring" by="noor.wears" href="/Main" /> : null}
            {msgs.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {isDesignThread ? <PieceAttachment name="Square-toe loafer" detail="Size 38 · held until Fri" priceCents={32500} href="/Bag" /> : null}
          </Rise>
        </ScrollView>

        {reach === 'locked' ? null : <QuickReplies replies={QUICK_REPLIES} onPick={add} />}
        <Composer to={p.name} onSend={add} onShareLook={shareLook} lockedCopy={reach === 'locked' ? lockedCopy(p) : undefined} />
      </KeyboardAvoidingView>
    </Screen>
  );
}
